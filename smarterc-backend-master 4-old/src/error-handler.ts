import { NextFunction, Request, Response } from 'express';
import { CustomError } from './errors';
import { AuthApiError } from 'auth0';
import {
  InsufficientScopeError,
  InvalidRequestError,
  InvalidTokenError,
  UnauthorizedError,
} from 'express-oauth2-jwt-bearer';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log('err in errorHandler', err);

  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AuthApiError || err instanceof CustomError) {
    return res.status(err.statusCode).send(err.body);
  }

  if (
    err instanceof UnauthorizedError ||
    err instanceof InvalidRequestError ||
    err instanceof InvalidTokenError ||
    err instanceof InsufficientScopeError
  ) {
    return res.status(err.status).json({
      message: 'Unathorized',
    });
  }

  res.status(500).send({ errors: [{ message: 'Something went wrong' }] });
};
