import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import hubspot from '../services/hubspot';
import { CustomError } from '../errors';

const router = express.Router();

const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const contact = await hubspot.getContact(req.user.email);
    if (!contact) {
      throw new CustomError(400, {
        message: "Can't get contact information.",
        code: 'ContactNotFound',
      });
    }
    res.json(
      isNaN(+contact.dashboard_current_step)
        ? 0
        : +contact.dashboard_current_step
    );
  } catch (error) {
    return next(error);
  }
});

router.patch(
  '/',
  [body('dashboard_current_step').isInt(), validate],
  async (req: Request, res: Response) => {
    await hubspot.updateContact(req.user.email, req.body);
    res.status(204).json(null);
  }
);

export default router;
