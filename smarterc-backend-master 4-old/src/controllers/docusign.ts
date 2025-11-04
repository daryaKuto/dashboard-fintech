import express, { NextFunction, Request, Response } from 'express';
import dsService from '../services/docusign';
import config from '../config';
import hubspot from '../services/hubspot';
import authMiddleware from '../middlewares/authMiddleware';
import basicAuth from 'express-basic-auth';
import { publishMessage } from '../services/pubsub';
import { Contact, HookEnvelopeEvent } from '../types';
import { CustomError } from '../errors';
import envelopesRepo from '../repositories/envelopes';
import { sleep } from '../helpers';

const router = express.Router();

router.get('/callback', async (req: Request, res: Response) => {
  await dsService.exchangeCode(req.query.code as string);
  return res.json({ message: 'success' });
});

router.post(
  '/envelopes',
  authMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    try {
      let contact: Contact | null = null;

      contact = await hubspot.getContact(req.user.email);

      if (!contact) {
        await sleep(3000);
        contact = await hubspot.getContact(req.user.email);
      }

      if (!contact) {
        return next(
          new CustomError(400, {
            message: "Can't get contact information.",
            code: 'ContactNotFound',
          })
        );
      }

      const client = await dsService.getClient();

      let envelopeId = contact.docusign_envelope_id;

      if (!envelopeId) {
        const env = await client.envelopesApi.createEnvelope(
          config.DOCUSIGN_ACCOUNT_ID,
          {
            envelopeDefinition: {
              templateId: config.DOCUSIGN_TEMPLATE_ID,
              status: 'sent',
              emailSubject: 'Please sign this document',
              templateRoles: [
                {
                  defaultRecipient: 'true',
                  emailNotification: {
                    emailSubject: 'Please sign this document',
                  },
                  clientUserId: user.sub,
                  email: user.email,
                  name: contact.docusign__signer__full_name,
                  roleName: 'Signer',
                  tabs: {
                    textTabs: [
                      {
                        value: contact.docusign_legal_company_name,
                        tabLabel: 'docusign_legal_company_name',
                      },
                      {
                        value: contact.docusign_ein_tin,
                        tabLabel: 'docusign_ein_tin',
                      },
                      {
                        value: contact.docusign__signer__full_name,
                        tabLabel: 'docusign__signer__full_name',
                      },
                      {
                        value: contact.docusign__signer__title,
                        tabLabel: 'docusign__signer__title',
                      },
                      {
                        value: contact.docusign_legal_company_name,
                        tabLabel: 'docusign_legal_company_name',
                      },
                      {
                        value: contact.docusign_street_address,
                        tabLabel: 'docusign_street_address',
                      },
                      {
                        value: contact.docusign_street_address2,
                        tabLabel: 'docusign_street_address2',
                      },
                      {
                        value: contact.docusign_city,
                        tabLabel: 'docusign_city',
                      },
                      {
                        value: contact.docusign_state_region__select_,
                        tabLabel: 'docusign_state_region__select_',
                      },
                      {
                        value: contact.docusign_postal_code,
                        tabLabel: 'docusign_postal_code',
                      },
                      {
                        value:
                          contact.docusign_point_of_contact_for_legal_notices,
                        tabLabel: 'docusign_point_of_contact_for_legal_notices',
                      },
                      {
                        value: contact.docusign_email_for_poc_for_legal_notices,
                        tabLabel: 'docusign_email_for_poc_for_legal_notices',
                      },
                      {
                        value:
                          contact.docusign_negotiated_fee__ !== '' &&
                          contact.docusign_negotiated_fee__ !== undefined &&
                          !isNaN(+contact.docusign_negotiated_fee__)
                            ? contact.docusign_negotiated_fee__
                            : '25',
                        tabLabel: 'docusign_negotiated_fee__',
                      },
                    ],
                  },
                },
              ],
            },
          }
        );

        await hubspot.updateContact(req.user.email, {
          docusign_envelope_id: env.envelopeId,
        });

        envelopeId = env.envelopeId;
      }

      if (!envelopeId) {
        throw new Error('Envelope id is not found');
      }

      await envelopesRepo.addEnvelope({
        envelope_id: envelopeId,
        user_email: user.email,
        user_sub: user.sub,
      });

      const result = await dsService.createRecipientView(
        client.envelopesApi,
        envelopeId,
        user.email,
        contact.docusign__signer__full_name,
        user.sub
      );

      res.send(result);
    } catch (error) {
      console.log('Error envelope post: ', error);
      next(error);
    }
  }
);

router.post(
  '/hook',
  basicAuth({
    users: { [config.DOCUSIGN_BASIC_USER]: config.DOCUSIGN_BASIC_PASSWORD }, // Replace 'username' and 'password' with your actual credentials
    unauthorizedResponse: 'Unauthorized Access',
  }),
  async (req, res, next) => {
    try {
      const body = req.body as HookEnvelopeEvent;

      if (body.event !== 'envelope-completed') {
        throw new Error('Invalid envelope event');
      }

      const envelope = await envelopesRepo.getEnvelope(body.data.envelopeId);

      if (!envelope) {
        throw new Error('Cannot find envelope');
      }

      const event = {
        ...body,
        sub: envelope.user_sub,
        email: envelope.user_email,
      };

      await hubspot.updateContact(envelope.user_email, {
        docusign_envelope_id: body.data.envelopeId,
        docusign_envelope_status: 'completed',
        dashboard_current_step: '2',
      });

      await publishMessage(config.TOPIC_NAME, event);
      console.log('Sent envelope event message to pub/sub', event);

      res.status(200).json({ message: 'success' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
