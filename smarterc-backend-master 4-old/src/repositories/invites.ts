import db from '../services/db';

interface Invite {
  user_email: string;
  user_sub: string;
  invite_id: string;
  contact_id: string;
  created_at: string;
  updated_at?: string;
}
const COLLECTION = 'invites';

async function addInvite({
  invite_id,
  user_email,
  user_sub,
}: Omit<Invite, 'created_at'>): Promise<void> {
  await db.collection(COLLECTION).doc(invite_id).set({
    user_sub,
    invite_id,
    user_email,
    created_at: new Date().toISOString(),
  });
}
async function getInvite(invite_id: string): Promise<Invite | null> {
  const envelopeDoc = await db.collection(COLLECTION).doc(invite_id).get();
  if (envelopeDoc.exists) {
    const envelope = envelopeDoc.data() as Invite;
    return envelope;
  } else {
    return null;
  }
}

export default { addInvite, getInvite };
