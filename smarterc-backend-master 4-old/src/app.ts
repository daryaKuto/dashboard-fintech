import express, { NextFunction, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import auth0Service from './services/auth0';
import cors from 'cors';
import morgan from 'morgan';
import stepController from './controllers/step';
import docusignController from './controllers/docusign';
import surveyController from './controllers/survey';
import taxstatusController from './controllers/taxstatus';
import fileinviteController from './controllers/fileinvite';
import contactController from './controllers/contact';
import finchController from './controllers/finch';
import authMiddleware from './middlewares/authMiddleware';
import { errorHandler } from './error-handler';
import config from './config';
import 'express-async-errors';
import places from './services/places';
import { generatePassword } from './helpers';
import * as Sentry from '@sentry/node';
import { ProfilingIntegration } from '@sentry/profiling-node';

const app = express();

if (config.APP_ENV) {
  Sentry.init({
    environment: config.APP_ENV,
    dsn: 'https://d28f5a4ecd1570c57f15c3b09ce1d1bb@o4506826841522176.ingest.sentry.io/4506827104190464',
    integrations: [
      // enable HTTP calls tracing
      new Sentry.Integrations.Http({ tracing: true }),
      // enable Express.js middleware tracing
      new Sentry.Integrations.Express({ app }),
      new ProfilingIntegration(),
    ],
    // Performance Monitoring
    tracesSampleRate: 1.0, //  Capture 100% of the transactions
    // Set sampling rate for profiling - this is relative to tracesSampleRate
    profilesSampleRate: 1.0,
  });
}

// The request handler must be the first middleware on the app
app.use(Sentry.Handlers.requestHandler());

// TracingHandler creates a trace for every incoming request
app.use(Sentry.Handlers.tracingHandler());

app.use(morgan('combined'));
app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.post(
  '/api/hook',
  body('email').notEmpty().isEmail(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;
    const client = await auth0Service.getManagementClient();

    const user = await client.users.create({
      email,
      connection: config.AUTH0_DB_NAME,
      password: generatePassword(),
    });

    await auth0Service.authClient.database.changePassword({
      email,
      connection: config.AUTH0_DB_NAME,
      client_id: config.AUTH0_SPA_CLIENT_ID,
    });

    res.status(200).json({ user });
  }
);

app.get(
  '/api/places',
  authMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { input } = req.query;

      const response = await places.getAddressPrediction(input as string);

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
);

app.use('/api/contact', authMiddleware, contactController);
app.use('/api/steps', authMiddleware, stepController);
app.use('/api/survey', authMiddleware, surveyController);
app.use('/api/finch', authMiddleware, finchController);
app.use('/api/docusign', docusignController);
app.use('/api/taxstatus', taxstatusController);
app.use('/api/fileinvite', fileinviteController);

// The error handler must be registered before any other error middleware and after all controllers
app.use(Sentry.Handlers.errorHandler());
app.use(errorHandler);

export { app };
