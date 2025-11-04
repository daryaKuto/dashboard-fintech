import express, { NextFunction, Request, Response } from 'express';
import fileinviteService, {
  InviteStatusEnum,
  StatusChangeWebhookPayload,
} from '../services/fileinvite';
import hubspot from '../services/hubspot';
import { CustomError } from '../errors';
import config from '../config';
import { addDays, isBefore } from 'date-fns';
import { publishMessage } from '../services/pubsub';
import authMiddleware from '../middlewares/authMiddleware';
import basicAuth from 'express-basic-auth';
import invitesRepo from '../repositories/invites';

const router = express.Router();

router.post(
  '/invites',
  authMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const client = await fileinviteService.getClient();
      const hbsptContact = await hubspot.getContact(req.user.email);

      if (!hbsptContact) {
        return next(
          new CustomError(400, {
            message: "Can't get contact information.",
            code: 'ContactNotFound',
          })
        );
      }

      let inviteContactId = undefined;
      if (hbsptContact.fileinvite_invite_id) {
        try {
          const dbInvite = await invitesRepo.getInvite(
            hbsptContact.fileinvite_invite_id
          );

          const invite = await fileinviteService.getInvite(
            client,
            hbsptContact.fileinvite_invite_id
          );

          if (!invite.contacts[0]) {
            return next(
              new CustomError(400, {
                message: "Can't get contact from fileinvite.",
              })
            );
          }

          if (isBefore(new Date(), new Date(invite.due_date))) {
            return res
              .status(200)
              .json({ url: invite.contacts[0].portal, status: invite.status });
          } else {
            inviteContactId = dbInvite?.contact_id;
          }
        } catch (error) {
          console.log('Error: ', error);
        }
      }

      const invite = await fileinviteService.createInvite(client, {
        send: true,
        due_date: addDays(new Date(), 14).toISOString(),
        contacts: [
          inviteContactId || {
            email: req.user.email,
            firstname: hbsptContact.firstname_dsh,
            lastname: hbsptContact.lastname_dsh,
            reference_id: req.user.sub,
          },
        ],
        templates: [config.FILEINVITE_TEMPLATE_ID],
        reference_id: req.user.sub,
      });

      await hubspot.updateContact(req.user.email, {
        fileinvite_contact_id: invite.contacts[0].id,
        fileinvite_invite_id: invite.id,
      });

      await invitesRepo.addInvite({
        invite_id: invite.id,
        user_email: req.user.email,
        user_sub: req.user.sub,
        contact_id: invite.contacts[0].id,
      });

      return res.status(200).json({ url: invite.contacts[0].portal });
    } catch (error: any) {
      console.log('Error: ', JSON.stringify(error.response?.data, null, 2));
      next(error);
    }
  }
);

router.post(
  '/hook',
  basicAuth({
    users: { [config.FILEINVITE_BASIC_USER]: config.FILEINVITE_BASIC_PASSWORD },
    unauthorizedResponse: 'Unauthorized Access',
  }),
  async (req, res, next) => {
    try {
      const payload = (req.body as StatusChangeWebhookPayload).data;

      const invite = await invitesRepo.getInvite(payload.id);

      if (!invite) {
        throw new Error('Invite not found');
      }

      const event = {
        event: 'invite_status_changed',
        ...payload,
        sub: invite.user_sub,
        email: invite.user_email,
      };

      if (payload.status === InviteStatusEnum.returned) {
        await hubspot.updateContact(invite.user_email, {
          fileinvite_invite_status: payload.status,
          dashboard_current_step: '5',
        });
      } else {
        await hubspot.updateContact(invite.user_email, {
          fileinvite_invite_status: payload.status,
        });
      }

      await publishMessage(config.TOPIC_NAME, event);
      console.log('Sent fileinvite event message to pub/sub', event);

      res.status(200).json({ message: 'success' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
