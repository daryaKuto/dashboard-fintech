import { Firestore } from '@google-cloud/firestore';
import config from '../config';

const firestore = new Firestore({
  projectId: config.PROJECT_ID,
  databaseId: config.DB_NAME,
});

export default firestore;
