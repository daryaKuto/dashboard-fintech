import config from '../config';
import {
  PayRollPeriod,
  Payroll,
  PayStatement,
  Directory,
  prepareCSV,
  Company,
  Payment,
} from '../helpers/finch.heplers';
import finchConnectionsRepo from '../repositories/finch-connections';
import axios, { AxiosInstance } from 'axios';
import { format } from 'date-fns';
import { json2csv } from 'json-2-csv';

export interface FinchTokenResponse {
  company_id: string;
  account_id: string;
  provider_id: string;
  products: [
    'directory',
    'individual',
    'employment',
    'payment',
    'pay_statement',
    'benefits',
  ];
  connection_type: string;
  client_type: string;
  access_token: string;
}

interface PostPayStatementInput {
  requests: { payment_id: string }[];
}

export default {
  generateCSVString: async (
    payStatements: PayStatement[],
    directory: Directory
  ) => {
    const arr = prepareCSV(payStatements, directory);
    try {
      const csvString = await json2csv(arr);
      return csvString;
    } catch (error) {
      console.error('Error: ', error);
    }
  },
  exchangeCode: async (code: string): Promise<FinchTokenResponse> => {
    const res = await axios.post(
      `${config.FINCH_API_ENDPOINT}/auth/token`,
      {
        client_id: config.FINCH_CLIENT_ID,
        client_secret: config.FINCH_CLIENT_SECRET,
        code,
        redirect_uri: config.FRONTEND_URL,
      },
      {
        headers: {
          'Finch-API-Version': '2020-09-17',
        },
      }
    );

    return res.data;
  },
  getClient: async (user_sub: string) => {
    const connection = await finchConnectionsRepo.getConnection(user_sub);

    if (!connection) {
      throw new Error('Unauthorized: Finch connection not found.');
    }

    const client = axios.create({
      baseURL: config.FINCH_API_ENDPOINT,
      headers: {
        Authorization: `Bearer ${connection.access_token}`,
        'Finch-API-Version': '2020-09-17',
      },
    });

    return client;
  },
  getCompany: async (client: AxiosInstance) => {
    const res = await client.get<Company>('/employer/company');
    return res.data;
  },
  getDirectory: async (client: AxiosInstance) => {
    const res = await client.get<Directory>('/employer/directory');
    return res.data;
  },
  getPayment: async (
    client: AxiosInstance,
    start_date: string,
    end_date?: string
  ) => {
    const res = await client.get<Payment[]>('/employer/payment', {
      params: {
        start_date,
        end_date: end_date || format(new Date(), 'yyyy-MM-dd'),
      },
    });
    return res.data;
  },
  postPayStatement: async (
    client: AxiosInstance,
    input: PostPayStatementInput
  ) => {
    const res = await client.post('/employer/pay-statement', input);
    return res.data;
  },
  getPayStatementsWithPayDate: (
    payRollPeriod: PayRollPeriod[],
    payRoll: Payroll[]
  ) => {
    const payStatement: any = [];
    for (let i = 0; i < payRollPeriod.length; i++) {
      const payment_id = payRollPeriod[i].payment_id;
      const pay_date = payRoll.find((x) => x.id === payment_id)?.pay_date;
      for (let j = 0; j < payRollPeriod[i].body.pay_statements.length; j++) {
        const pay_statement = payRollPeriod[i].body.pay_statements[j];
        pay_statement.pay_date = pay_date;
        payStatement.push(pay_statement);
      }
    }
    return payStatement;
  },
};
