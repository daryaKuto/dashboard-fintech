import axios, { AxiosInstance, AxiosResponse } from 'axios';
import config from '../config';
import { Contact } from '../types';
import taxpayerRepo from '../repositories/taxpayers';

const {
  TAX_STATUS_AUTH_SERVER,
  TAX_STATUS_CLIENT_ID,
  TAX_STATUS_CLIENT_SECRET,
  TAX_STATUS_SCOPE,
  TAX_STATUS_API_ENDPOINT,
  TAX_STATUS_COMPANY_ID,
} = config;

interface TaxpayersConfig {
  contact: Contact;
  userEmail: string;
  individualCollectTaxRecords?: boolean;
  businessCollectTaxRecords?: boolean;
}

export interface Address {
  addressType?: string;
  street: string;
  city: string;
  state?: string;
  zip: string;
  province?: string;
  country: string;
}

interface BusinessInfo {
  ein: string;
  businessName: string;
  phone?: string;
  title: string;
  fiscal: number;
  caseRole?: string;
  kyb: boolean;
  collectTaxRecords: boolean;
  address?: Address;
}

export interface Individual {
  consentExperienceURL?: string;
  ssn?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  mobile: string;
  caseRole?: string;
  collectTaxRecords: boolean;
  kyc: boolean;
  requestViaEmail: boolean;
  requestViaSMS: boolean;
  address?: Address;
  businesses: BusinessInfo[];
}

export interface Participants {
  individuals: Individual[];
}

export interface PostTaxpayersInput {
  participants: Participants;
}

interface Consent {
  Last4: string;
  FirstName: string;
  LastName: string;
  ConsentLink: string;
}

export interface TaxpayersResponse {
  CaseLink: string;
  ConsentLinks: Consent[];
}

const perpareTaxPayers = ({
  contact,
  userEmail,
  individualCollectTaxRecords = true,
  businessCollectTaxRecords = true,
}: TaxpayersConfig): PostTaxpayersInput => {
  const COUNTRY = 'US';
  const SSN = '222222222'; // hardcoded for now until we testing

  // #TODO: field for storing taxform_dsh
  // #TODO: field for storing firstyeartaxreturn_dsh
  const preparedData: PostTaxpayersInput = {
    participants: {
      individuals: [
        {
          ssn: SSN,
          caseRole: 'Signer',
          firstName: contact.taxstatus_individual_firstname!,
          lastName: contact.taxstatus_individual_lastname!,
          email: userEmail,
          mobile: contact.company_phone_dsh!,
          collectTaxRecords: individualCollectTaxRecords,
          kyc: false,
          requestViaEmail: false,
          requestViaSMS: false,
          businesses: [
            {
              ein: contact.taxstatus_business_fein!,
              phone: contact.company_phone_dsh,
              businessName: contact.taxstatus_business_businessname!,
              collectTaxRecords: businessCollectTaxRecords,
              kyb: false,
              title: contact.taxstatus_business_title!,
              fiscal: +contact.taxstatus_business_fiscal!,
            },
          ],
        },
      ],
    },
  };

  if (preparedData.participants.individuals[0].collectTaxRecords) {
    preparedData.participants.individuals[0].address = {
      street: contact.streetaddress_dsh + ' ' + contact.unitnumber_dsh,
      city: contact.city_dsh!,
      state: contact.state_dsh,
      zip: contact.zip_dsh!,
      country: COUNTRY,
    };
  }

  if (
    preparedData.participants.individuals[0].businesses[0].collectTaxRecords
  ) {
    preparedData.participants.individuals[0].businesses[0].address = {
      street: contact.taxstatus_business_street!,
      city: contact.taxstatus_business_city!,
      state: contact.taxstatus_business_state,
      zip: contact.taxstatus_business_zip!,
      country: COUNTRY,
    };
  }

  return preparedData;
};

class TaxStatusClient {
  private token: string = '';
  private expiresAt: number = 0;
  private tokenType: string = 'Bearer';
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: TAX_STATUS_API_ENDPOINT,
    });

    this.client.interceptors.request.use(
      async (config) => {
        if (!this.token || this.expiresAt < Date.now() / 1000) {
          const { access_token, token_type, expires_in } =
            await this.getToken();
          this.token = access_token;
          this.expiresAt = Date.now() / 1000 + expires_in;
          this.tokenType = token_type;
        }

        config.headers.Authorization = `${this.tokenType} ${this.token}`;
        config.headers.euid = TAX_STATUS_COMPANY_ID;

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  private async getToken(): Promise<{
    access_token: string;
    token_type: string;
    expires_in: number;
  }> {
    const formData = new URLSearchParams();
    formData.append('client_id', TAX_STATUS_CLIENT_ID);
    formData.append('client_secret', TAX_STATUS_CLIENT_SECRET);
    formData.append('grant_type', 'client_credentials');
    formData.append('scope', TAX_STATUS_SCOPE);

    const res = await axios.post(`${TAX_STATUS_AUTH_SERVER}/token`, formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return res.data;
  }

  public async postRequestLink(
    contact: Contact,
    userEmail: string,
    sub: string
  ) {
    const input = {
      companyId: config.TAX_STATUS_COMPANY_ID,
      callback: `${config.AUTH0_API_IDENTIFIER}/api/taxstatus/callback`,
      ...perpareTaxPayers({ contact, userEmail }),
    };

    const res = await this.client.post<
      PostTaxpayersInput,
      AxiosResponse<TaxpayersResponse>
    >('/taxpayers', input);

    await taxpayerRepo.addTaxpayer({
      user_email: userEmail,
      user_sub: sub,
      ein: contact.taxstatus_business_fein!,
    });

    return res.data;
  }
}

export default new TaxStatusClient();
