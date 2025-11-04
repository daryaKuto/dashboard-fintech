import db from '../services/db';

interface PayrollInput {
  user_sub: string;
  user_email: string;
  company_id: string;
  privder_id: string;
  file: string;
  company_name: string;
}

interface Payroll extends PayrollInput {
  created_at: string;
  id: string;
}

const COLLECTION = 'payrolls';

async function addPayroll(input: PayrollInput) {
  const documentRef = await db
    .collection(COLLECTION)
    .add({ ...input, created_at: new Date().toISOString() });
  return documentRef.id;
}

async function getPayrollByUser(userSub: string): Promise<Payroll[]> {
  const querySnapshot = await db
    .collection(COLLECTION)
    .where('user_sub', '==', userSub)
    .get();

  const payrolls = querySnapshot.docs.map((doc) => doc.data()) as Payroll[];
  return payrolls;
}

export default { addPayroll, getPayrollByUser };
