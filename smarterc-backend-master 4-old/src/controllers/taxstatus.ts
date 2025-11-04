import express, { NextFunction, Request, Response } from 'express';
import authMiddleware from '../middlewares/authMiddleware';
import taxStatusClient from '../services/taxStatus';
import { CustomError } from '../errors';
import hubspot from '../services/hubspot';
import { publishMessage } from '../services/pubsub';
import config from '../config';
import taxpayersRepo from '../repositories/taxpayers';

const router = express.Router();

const isNotInTheSystem = (v: TaxStatusCallbackPayload) => {
  return v.taxpayer && v.taxpayer === 'Waiting on IRS';
};

interface TaxStatusCallbackPayload {
  EIN: string;
  taxpayer?: string;
}

router.post('/callback', async (req, res) => {
  const body = req.body as TaxStatusCallbackPayload;

  if (isNotInTheSystem(body)) {
    throw new Error('Taxpayer is not in the taxstatus system');
  }

  await taxpayersRepo.updateTaxpayerStatus(
    body.EIN,
    isNotInTheSystem(body) ? 'failure' : 'success'
  );

  const taxpayerData = await taxpayersRepo.getTaxpayer(body.EIN);

  if (!taxpayerData) {
    throw new Error('EIN not found');
  }

  const event = {
    event: 'taxstatus_consent_given',
    ...body,
    sub: taxpayerData.user_sub,
    email: taxpayerData.user_email,
  };

  await hubspot.updateContact(taxpayerData.user_email, {
    taxstatus_consent_status: 'given',
    dashboard_current_step: '3',
  });

  await publishMessage(config.TOPIC_NAME, event);
  console.log('Sent taxstatus event message to pub/sub', event);

  res.status(200).json({ message: 'success' });
});

router.post(
  '/taxpayers',
  authMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await hubspot.getContact(req.user.email);

      if (!contact) {
        return next(
          new CustomError(400, {
            message: "Can't get contact information.",
            code: 'ContactNotFound',
          })
        );
      }
      const data = await taxStatusClient.postRequestLink(
        contact,
        req.user.email,
        req.user.sub
      );

      await hubspot.updateContact(req.user.email, {
        taxstatus_consent_link_dsh: data.ConsentLinks[0].ConsentLink,
      });

      res.status(200).json({
        url: data.ConsentLinks[0].ConsentLink,
      });
    } catch (error: any) {
      next(
        new CustomError(error.response?.status || 500, error.response?.data)
      );
    }
  }
);

export default router;
