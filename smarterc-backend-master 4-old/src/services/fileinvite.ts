import axios, { AxiosInstance, AxiosResponse } from 'axios';
import config from '../config';
import secretManagerService from './secret-manager';

export interface FileinviteAuthResult {
  token_type: string;
  expires_in: string;
  access_token: string;
  refresh_token: string;
}

export interface FileinviteTokens extends FileinviteAuthResult {
  expires_at: number;
}

interface FileInviteResponse<T> {
  data: T;
}

const storeTokens = async (tokens: FileinviteAuthResult) => {
  const expires_at = Math.floor(Date.now() / 1000) + Number(tokens.expires_in);

  const result = { ...tokens, expires_at };

  await secretManagerService.updateSecret(
    config.FILEINVITE_TOKENS_SECRET_NAME,
    JSON.stringify(result)
  );

  return result;
};

const getTokens = async () => {
  const tokens = await secretManagerService.accessSecretVersion(
    config.FILEINVITE_TOKENS_SECRET_NAME
  );

  return JSON.parse(tokens) as FileinviteTokens;
};

// const generateTokens = async () => {
//   const response = await axios.post(
//     config.FILEINVITE_API_ENDPOINT + '/oauth/token',
//     {
//       grant_type: 'password',
//       client_id: config.FILEINVITE_CLIENT_ID,
//       client_secret: config.FILEINVITE_CLIENT_SECRET,
//       username: config.FILEINVITE_USERNAME,
//       password: config.FILEINVITE_PASSWORD,
//     },
//     {
//       headers: {
//         'Content-Type': 'application/json',
//       },
//     }
//   );

//   storeTokens(response.data);
// };

const refreshTokens = async (refresh_token: string) => {
  const response = await axios.post(
    config.FILEINVITE_API_ENDPOINT + '/oauth/token',
    {
      grant_type: 'refresh_token',
      client_id: config.FILEINVITE_CLIENT_ID,
      client_secret: config.FILEINVITE_CLIENT_SECRET,
      refresh_token,
    },
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  await storeTokens(response.data);

  return response.data;
};

const isTokenValid = (expires_at: number) => {
  return expires_at > Date.now() / 1000;
};

const getClient = async () => {
  let tokens = await getTokens();
  if (!isTokenValid(tokens.expires_at)) {
    tokens = await refreshTokens(tokens.refresh_token);
  }

  return axios.create({
    baseURL: config.FILEINVITE_API_ENDPOINT + '/api/v2',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + tokens.access_token,
    },
  });
};

interface CreateContactInput {
  firstname: string;
  lastname: string;
  email: string;
  phone?: Phone;
  company_id?: string;
}

interface CreateContactResponse {
  id: string;
  created_at: string;
}

interface Attachment {
  filename: string;
  file: string | null; // URL or null if user does not have access permissions
}

interface LiveFormFile {
  contact_id: string;
  filename: string;
  url: string;
  date: string;
  status: string;
}

interface LiveForm {
  filename: string;
  original_file: string;
  type: string;
  files: LiveFormFile[];
}

interface Note {
  note: string;
  contact_id: string;
  created_at: string;
}

interface Return {
  filename: string;
  file: string | null; // URL or null if user does not have access permissions
  pdf: string | null; // URL or null if user does not have access permissions
  uploaded_by: string;
  uploaded_for: string;
  created_at: string;
}

interface IRequest {
  id: string;
  title: string;
  description: string;
  type: string;
  redaction: string;
  allcansee: boolean;
  everyoneassigned: boolean;
  oneresponse: boolean;
  contacts: {
    contact_id: string;
    status: string;
  }[];
  attachments: Attachment[];
  live_forms: LiveForm[];
  notes: Note[];
  returns: Return[];
}

interface CloudStorageSettings {
  service: string;
  folder_id: string;
  folder_name: string;
}

interface ReminderSettings {
  almostdue_reminder: number;
  overdue_reminder: number;
}

interface Template {
  id: string;
  name: string;
  subject: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  settings: {
    cloud_storage: CloudStorageSettings;
    reminders: ReminderSettings;
  };
  requests: IRequest[];
}

interface CreateInviteResponse {
  id: string;
  reference_id: string;
  created_at: string;
  sent: boolean;
  contacts: {
    reference_id: string;
    id: string;
    portal: string;
  }[];
}

export enum InviteStatusEnum {
  sent = 'sent',
  viewed = 'viewed',
  progressing = 'progressing',
  returned = 'returned',
  closed = 'closed',
}

interface Invite extends CreateInviteResponse {
  id: string;
  subject: string;
  status: InviteStatusEnum;
  due_date: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  reference_id: string;
  sent_at: string;
  settings: {
    cloud_storage: CloudStorageSettings;
    reminders: ReminderSettings;
    password_protected: boolean;
  };
  requests: IRequest[];
}

interface Phone {
  number: string;
  is_sms: boolean;
}

interface Contact {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: Phone;
  company_id: string;
  created_at: string;
  updated_at: string;
}

interface CreateInviteInput {
  send: boolean;
  subject?: string;
  message?: string;
  due_date: string;
  reference_id?: string;
  contacts: (
    | string
    | (CreateContactInput & {
        reference_id?: string;
      })
  )[];
  templates: string[];
  settings?: CloudStorageSettings;
  requests?: Request;
}

const createContact = async (
  client: AxiosInstance,
  input: CreateContactInput
) => {
  const result = await client.post<
    CreateContactInput,
    AxiosResponse<FileInviteResponse<CreateContactResponse>>
  >('/contacts', input);

  return result.data.data;
};

const getInvite = async (client: AxiosInstance, id: string) => {
  const result = await client.get<FileInviteResponse<Invite>>(`/invites/${id}`);

  return result.data.data;
};
const getContact = async (client: AxiosInstance, contactId: string) => {
  const result = await client.get<FileInviteResponse<Contact>>(
    `/contacts/${contactId}`
  );

  return result.data.data;
};

const getTemplate = async (client: AxiosInstance, templateId: string) => {
  const result = await client.get<FileInviteResponse<Template>>(
    `/templates/${templateId}`
  );

  return result.data.data;
};

const createInvite = async (
  client: AxiosInstance,
  input: CreateInviteInput
) => {
  const result = await client.post<
    CreateInviteInput,
    AxiosResponse<FileInviteResponse<CreateInviteResponse>>
  >(`/invites`, input);

  return result.data.data;
};

export interface StatusChangeWebhookPayload {
  data: {
    id: string;
    reference_id: string;
    status: string;
    contact_id: string;
    time: string; // You might want to use a Date type if you parse the string into a Date object
  };
}

export default {
  getInvite,
  getClient,
  createContact,
  getContact,
  getTemplate,
  createInvite,
};
