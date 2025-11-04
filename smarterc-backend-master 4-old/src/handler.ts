import hubspot from './services/hubspot';
import { PubSubFunctionEvents } from './enums';
import finchService from './services/finch';
import { FinchConnctedEvent } from './types';
import { format } from 'date-fns';
import finchConnectionsRepo from './repositories/finch-connections';
import storage from './services/storage';
import payrollsRepo from './repositories/payrolls';

const isFinchConnectedEvent = (v: any): v is FinchConnctedEvent => {
  return v.event === PubSubFunctionEvents.FINCH_CONNECTED;
};

const handler = async (event: any) => {
  console.log('event', event);

  const eventString = Buffer.from(event.data, 'base64').toString();

  const data = JSON.parse(eventString);

  if (isFinchConnectedEvent(data)) {
    try {
      const contact = await hubspot.getContact(data.email);
      if (!contact) {
        throw new Error(`Can't get contact information for ${data.sub}`);
      }

      const connection = await finchConnectionsRepo.getConnection(data.sub);

      if (!connection) {
        throw new Error(`Finch isn't connected for ${data.sub}`);
      }

      const client = await finchService.getClient(data.sub);
      const companyRes = await finchService.getCompany(client);
      const directoryRes = await finchService.getDirectory(client);

      const paymentRes = await finchService.getPayment(
        client,
        format(new Date(+contact.firstyeartaxreturn_dsh, 0, 1), 'yyyy-MM-dd')
      );

      const postPayStatementRes = await finchService.postPayStatement(client, {
        requests: paymentRes.map((p) => ({
          payment_id: p.id,
        })),
      });

      const payStatements = await finchService.getPayStatementsWithPayDate(
        postPayStatementRes.responses,
        paymentRes
      );

      const csvStrng = await finchService.generateCSVString(
        payStatements,
        directoryRes
      );

      if (!csvStrng) {
        throw new Error(`Can't process payroll data for ${data.sub}`);
      }

      const companyName = companyRes.legal_name
        .replace(/ /g, '_')
        .toLowerCase();

      const filename = `payrolls/${data.email}/${companyName}/payroll_${connection.provider_id}_${Date.now()}.csv`;

      try {
        await storage.saveFile(filename, csvStrng, {
          user_sub: data.sub,
          user_email: data.email,
          company_id: companyRes.id,
          company_name: companyRes.legal_name,
          privder_id: connection.provider_id,
        });

        await payrollsRepo.addPayroll({
          user_sub: data.sub,
          user_email: data.email,
          company_id: companyRes.id,
          privder_id: connection.provider_id,
          file: filename,
          company_name: companyRes.legal_name,
        });
      } catch (error) {
        throw new Error(`Can't store csv file for ${data.sub}`);
      }
    } catch (error) {
      console.error('Error: ', error);
    }
  }

  console.log(`Recieved event: ${eventString}`);
};

export { handler };
