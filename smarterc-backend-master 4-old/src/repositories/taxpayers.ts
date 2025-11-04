import db from '../services/db';

interface Taxpayer {
  user_email: string;
  user_sub: string;
  ein: string;
  status?: 'success' | 'failure';
  created_at?: string;
  updated_at?: string;
}

const COLLECTION = 'taxpayers';

async function addTaxpayer({
  user_email,
  user_sub,
  ein,
}: Taxpayer): Promise<void> {
  await db.collection(COLLECTION).doc(ein).set({
    user_sub,
    user_email,
    ein,
    created_at: new Date().toISOString(),
  });
}

async function getTaxpayer(ein: string): Promise<Taxpayer | null> {
  const taxpayerDoc = await db.collection(COLLECTION).doc(ein).get();
  if (taxpayerDoc.exists) {
    const result = taxpayerDoc.data() as Taxpayer;
    return result;
  } else {
    return null;
  }
}

async function updateTaxpayerStatus(
  ein: string,
  status: 'success' | 'failure'
) {
  await db.collection(COLLECTION).doc(ein).update({
    status,
    updated_at: new Date().toISOString(),
  });
}

export default {
  addTaxpayer,
  getTaxpayer,
  updateTaxpayerStatus,
};
