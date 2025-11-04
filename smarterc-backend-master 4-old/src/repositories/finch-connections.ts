import db from '../services/db';
import { FinchTokenResponse } from '../services/finch';

interface FinchConnection extends FinchTokenResponse {
  user_sub: string;
}

const COLLECTION = 'finch-connections';

async function addConnection(data: FinchConnection): Promise<void> {
  await db.collection(COLLECTION).doc(data.user_sub).set(data);
}

async function getConnection(
  user_sub: string
): Promise<FinchConnection | null> {
  const envelopeDoc = await db.collection(COLLECTION).doc(user_sub).get();
  if (envelopeDoc.exists) {
    const envelope = envelopeDoc.data() as FinchConnection;
    return envelope;
  } else {
    return null;
  }
}

export default { addConnection, getConnection };
