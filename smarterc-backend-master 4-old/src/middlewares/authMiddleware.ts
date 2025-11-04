import { RequestHandler } from 'express';
import { auth } from 'express-oauth2-jwt-bearer';
import config from '../config';
import jwt from 'jsonwebtoken';
import { CustomError } from '../errors';
import { errorHandler } from '../error-handler';

interface IdTokePayload {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture: string;
  updated_at: string;
  iss: string;
  aud: string;
  iat: number;
  exp: number;
  nonce: string;
}

export const userMiddleware: RequestHandler = (req, res, next) => {
  try {
    const idToken = req.headers.idtoken as string;
    const decoded = jwt.decode(idToken) as unknown as IdTokePayload;

    if (!decoded) {
      throw new CustomError(401, {
        message: 'Unathorized',
      });
    } else {
      req.user = decoded;
      next();
    }
  } catch (error) {
    next(error);
  }
};

export default [
  auth({
    audience: config.AUTH0_API_IDENTIFIER,
    issuerBaseURL: `https://${config.AUTH0_DOMAIN}/`,
    authRequired: true,
  }),
  userMiddleware,
];
