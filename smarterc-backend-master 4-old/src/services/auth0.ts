import config from '../config';
import { AuthenticationClient, ManagementClient, OAuth } from 'auth0';

const auth = new OAuth({
  domain: config.AUTH0_DOMAIN,
  clientId: config.AUTH0_CLIENT_ID,
  clientSecret: config.AUTH0_CLIENT_SECRET,
});

const getManagementClient = async () => {
  const token = await auth.clientCredentialsGrant({
    audience: `https://${config.AUTH0_DOMAIN}/api/v2/`,
    client_id: config.AUTH0_CLIENT_ID,
    client_secret: config.AUTH0_CLIENT_SECRET,
  });

  return new ManagementClient({
    domain: config.AUTH0_DOMAIN,
    token: token.data.access_token,
  });
};

export default {
  getManagementClient,
  authClient: new AuthenticationClient({
    domain: config.AUTH0_DOMAIN,
    clientId: config.AUTH0_CLIENT_ID,
    clientSecret: config.AUTH0_CLIENT_SECRET,
  }),
};
