import express, { NextFunction, Request, Response, Router } from 'express';
import hubspot from '../services/hubspot';
import { CustomError } from '../errors';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const contact = await hubspot.getContact(req.user.email);
    if (!contact) {
      throw new CustomError(400, {
        message: "Can't get contact information.",
        code: 'ContactNotFound',
      });
    }
    return res.json(contact);
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req: Request, res: Response) => {
  await hubspot.updateContact(req.user.email, req.body);
  res.status(204).json(null);
});

export default router;
