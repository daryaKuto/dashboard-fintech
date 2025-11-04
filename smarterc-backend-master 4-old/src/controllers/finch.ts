import express, { NextFunction, Request, Response, Router } from 'express';
import { body, validationResult } from 'express-validator';
import finchConnectionsRepo from '../repositories/finch-connections';
import finchService from '../services/finch';
import axios from 'axios';
import { CustomError } from '../errors';
import hubspot from '../services/hubspot';
import { format } from 'date-fns';
import storage from '../services/storage';
import payrollsRepo from '../repositories/payrolls';

const router: Router = express.Router();

router.post(
  '/connect',
  [
    body('code').isString(),
    (req: Request, res: Response, next: NextFunction) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      next();
    },
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { code } = req.body;

      const tokenResponse = await finchService.exchangeCode(code);

      await finchConnectionsRepo.addConnection({
        ...tokenResponse,
        user_sub: req.user.sub,
      });

      // await publishMessage(config.EVENT_FUNCTION_TOPIC_NAME, {
      //   event: PubSubFunctionEvents.FINCH_CONNECTED,
      //   sub: req.user.sub,
      //   email: req.user.email,
      // });

      // await hubspot.updateContact(req.user.email, {
      //   dashboard_current_step: '4',
      // });

      // await publishMessage(config.TOPIC_NAME, {
      //   event: PubSubFunctionEvents.FINCH_CONNECTED,
      //   sub: req.user.sub,
      //   email: req.user.email,
      // });

      return res.json({ message: 'connected' });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        next(
          new CustomError(error.response?.status || 500, error.response?.data)
        );
      } else {
        next(error);
      }
    }
  }
);

router.get('/connect', async (req: Request, res: Response) => {
  const connection = await finchConnectionsRepo.getConnection(req.user.sub);

  if (!connection) {
    return res.status(400).json({
      message: "Finch isn't connected",
    });
  }

  return res.json(true);
});

router.post(
  '/payroll',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const connection = await finchConnectionsRepo.getConnection(req.user.sub);

      if (!connection) {
        return res.status(400).json({
          message: "Finch isn't connected",
        });
      }

      const contact = await hubspot.getContact(req.user.email);
      if (!contact) {
        throw new CustomError(400, {
          message: "Can't get contact information.",
        });
      }

      const client = await finchService.getClient(req.user.sub);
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
        throw new CustomError(400, {
          message: "Can't process payroll data",
        });
      }

      const companyName = companyRes.legal_name
        .replace(/ /g, '_')
        .toLowerCase();

      const filename = `payrolls/${req.user.email}/${companyName}/payroll_${connection.provider_id}_${Date.now()}.csv`;

      try {
        await storage.saveFile(filename, csvStrng, {
          user_sub: req.user.sub,
          user_email: req.user.email,
          company_id: companyRes.id,
          company_name: companyRes.legal_name,
          privder_id: connection.provider_id,
        });

        await payrollsRepo.addPayroll({
          user_sub: req.user.sub,
          user_email: req.user.email,
          company_id: companyRes.id,
          privder_id: connection.provider_id,
          file: filename,
          company_name: companyRes.legal_name,
        });

        res.status(201).json({ message: 'CSV file created' });
      } catch (error) {
        throw new CustomError(400, {
          message: "Can't store csv file",
        });
      }
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  '/payroll',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const results = await payrollsRepo.getPayrollByUser(req.user.sub);

      const payroll = results.sort((a, b) => {
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      })[0];

      if (!payroll) {
        throw new CustomError(400, {
          message: "Can't get payroll",
        });
      }

      const urlRes = await storage.getObjectUrl(payroll.file);
      const url = urlRes[0];

      if (!url) {
        throw new CustomError(400, {
          message: "Can't get payroll url",
        });
      }

      res.json({ url });
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  '/directory',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const connection = await finchConnectionsRepo.getConnection(req.user.sub);
      if (!connection) {
        return res.status(400).json({
          message: "Finch isn't connected",
        });
      }

      const client = await finchService.getClient(req.user.sub);
      const directory = await finchService.getDirectory(client);
      res.json(directory);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
