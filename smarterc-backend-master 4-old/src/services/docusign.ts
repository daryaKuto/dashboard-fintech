import docusign from 'docusign-esign';
import config from '../config';
import axios from 'axios';
import secretManagerService from './secret-manager';

export interface DocusignAuthResult {
  accessToken: string;
  expiresIn: number | string;
  refreshToken: string;
  scope: string;
  tokenType: string;
}

export interface Tokens extends DocusignAuthResult {
  expiresAt: number | string;
}

export interface EnvelopeArgs {
  signerName: string;
  signerEmail: string;
  ccName: string;
  ccEmail: string;
}

const getTokens = async () => {
  const tokens = await secretManagerService.accessSecretVersion(
    config.DOCUSIGN_TOKENS_SECRET_NAME
  );

  return JSON.parse(tokens) as Tokens;
};

const getClient = async () => {
  let tokens = await getTokens();
  if (!isTokenValid(+tokens.expiresAt)) {
    tokens = await refreshTokens(tokens);
  }

  const apiClient = new docusign.ApiClient({
    oAuthBasePath: config.DOCUSIGN_AUTH_URL,
    basePath: config.DOCUSIGN_API_ENDPOINT + '/restapi',
  });

  apiClient.addDefaultHeader('Authorization', 'Bearer ' + tokens.accessToken);

  const envelopesApi = new docusign.EnvelopesApi(apiClient);

  return {
    apiClient,
    envelopesApi,
  };
};

export async function exchangeCode(code: string) {
  const apiClient = new docusign.ApiClient({
    oAuthBasePath: config.DOCUSIGN_AUTH_URL,
    basePath: config.DOCUSIGN_API_ENDPOINT + '/restapi',
  });

  const response: DocusignAuthResult = await apiClient.generateAccessToken(
    config.DOCUSIGN_CLIENT_ID,
    config.DOCUSIGN_CLIENT_SECRET,
    code
  );

  await storeTokens(response);
}

function makeRecipientViewRequest(
  dsReturnUrl: string,
  signerEmail: string,
  signerName: string,
  signerClientId: string
): docusign.RecipientViewRequest {
  const viewRequest = {} as docusign.RecipientViewRequest;

  viewRequest.returnUrl = dsReturnUrl + '?docusignSigned=1';
  viewRequest.authenticationMethod = 'none';
  viewRequest.email = signerEmail;
  viewRequest.userName = signerName;
  viewRequest.clientUserId = signerClientId;

  return viewRequest;
}

const isTokenValid = (expiresAt: number): boolean => {
  return expiresAt > Date.now() / 1000 - 60;
};

const storeTokens = async (tokens: DocusignAuthResult) => {
  const expiresAt = Math.floor(Date.now() / 1000) + Number(tokens.expiresIn);

  const result: Tokens = { ...tokens, expiresAt };

  await secretManagerService.updateSecret(
    config.DOCUSIGN_TOKENS_SECRET_NAME,
    JSON.stringify(result)
  );

  return result;
};

const refreshTokens = async (tokens: Tokens) => {
  const data = new URLSearchParams();
  data.append('refresh_token', tokens.refreshToken);
  data.append('grant_type', 'refresh_token');
  const decodedString = Buffer.from(
    `${config.DOCUSIGN_CLIENT_ID}:${config.DOCUSIGN_CLIENT_SECRET}`
  ).toString('base64');

  const res = await axios.post(
    `${config.DOCUSIGN_AUTH_URL}/oauth/token`,
    data,
    {
      headers: {
        Authorization: `Basic ${decodedString}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  );

  const responseData = res.data as {
    access_token: string;
    expires_in: string;
    refresh_token: string;
    scope: string;
    token_type: string;
  };

  const authResult: DocusignAuthResult = {
    accessToken: responseData.access_token,
    expiresIn: responseData.expires_in,
    refreshToken: responseData.refresh_token,
    scope: responseData.scope,
    tokenType: responseData.token_type,
  };

  const newTokens = await storeTokens(authResult);

  return newTokens;
};

const createRecipientView = async (
  envelopesApi: docusign.EnvelopesApi,
  envelopeId: string,
  email: string,
  name: string,
  clientUserId: string
): Promise<any> => {
  const viewRequest = makeRecipientViewRequest(
    `${config.FRONTEND_URL}/loader.html`,
    email,
    name,
    clientUserId
  );

  const results = await envelopesApi.createRecipientView(
    config.DOCUSIGN_ACCOUNT_ID,
    envelopeId,
    {
      recipientViewRequest: viewRequest,
    }
  );

  return results;
};

export default { getClient, createRecipientView, exchangeCode };
