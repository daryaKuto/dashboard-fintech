import db from '../services/db';

interface Envelope {
  user_email: string;
  user_sub: string;
  envelope_id: string;
  created_at?: string;
  updated_at?: string;
}

const COLLECTION = 'envelopes';

async function addEnvelope({
  envelope_id,
  user_email,
  user_sub,
}: Envelope): Promise<void> {
  await db.collection(COLLECTION).doc(envelope_id).set({
    user_sub,
    envelope_id,
    user_email,
    created_at: new Date().toISOString(),
  });
}

async function getEnvelope(envelope_id: string): Promise<Envelope | null> {
  const envelopeDoc = await db.collection(COLLECTION).doc(envelope_id).get();
  if (envelopeDoc.exists) {
    const envelope = envelopeDoc.data() as Envelope;
    return envelope;
  } else {
    return null;
  }
}

export default { getEnvelope, addEnvelope };
