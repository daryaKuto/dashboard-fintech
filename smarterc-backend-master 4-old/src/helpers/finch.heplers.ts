export const sortArrByKey = (
  arr: any[],
  key: string,
  isReverse: boolean = false
) => {
  const sorted = arr.sort(function (a, b) {
    return isReverse ? a[key] - b[key] : (b[key] = a[key]);
  });
  return sorted;
};

export const getCsvFileName = (companyName: string) => {
  const now = new Date();
  const timeStamp =
    now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
  return `${companyName}_${timeStamp}.csv`;
};

export const getPayrollTypeFromPayStatement = (payStatement: PayStatement) => {
  return payStatement.type;
};

export const getTotalHoursFromPayStatement = (payStatement: PayStatement) => {
  return payStatement.total_hours.toString();
};

export const getEarningsByType = (
  payStatement: PayStatement,
  earningType: EarningType = EarningType.Salary
) => {
  const result: number =
    payStatement.earnings.find((x: { type: string }) => x.type === earningType)
      ?.amount || 0;
  return centsToUsd(result);
};

export const getTotalEarnings = (payStatement: PayStatement) => {
  const earnings: Earning[] = payStatement.earnings;
  let totalEarnings: number = 0;
  for (let i = 0; i < earnings.length; i++) {
    const earning: Earning = earnings[i];
    totalEarnings += earning.amount;
  }
  return centsToUsd(totalEarnings);
};

export const getTaxesByType = (
  payStatement: PayStatement,
  taxType: TaxType
) => {
  const result: number =
    payStatement.taxes.find((x: { type: string }) => x.type === taxType)
      ?.amount || 0;
  return centsToUsd(result);
};

export const getTotalTaxes = (payStatement: PayStatement) => {
  const taxes: Tax[] = payStatement.taxes;
  let totalTaxes: number = 0;
  for (let i = 0; i < taxes.length; i++) {
    const tax: Tax = taxes[i];
    totalTaxes += tax.amount;
  }
  return centsToUsd(totalTaxes);
};

export const getDeductionsByType = (
  payStatement: PayStatement,
  deductionType: DeductionType
) => {
  const result: number =
    payStatement.employee_deductions.find(
      (x: { type: string }) => x.type === deductionType
    )?.amount || 0;
  return centsToUsd(result);
};

export const getTotalDeductions = (payStatement: PayStatement) => {
  const deductions: Deduction[] = payStatement.employee_deductions;
  let totalDeductions: number = 0;
  for (let i = 0; i < deductions.length; i++) {
    const deduction: Deduction = deductions[i];
    totalDeductions += deduction.amount;
  }
  return centsToUsd(totalDeductions);
};

export const getContributionsByType = (
  payStatement: PayStatement,
  contributionType: ContributionType
) => {
  const result: number =
    payStatement.employer_contributions.find(
      (x: { type: string }) => x.type === contributionType
    )?.amount || 0;
  return centsToUsd(result);
};

export const getTotalContributions = (payStatement: PayStatement) => {
  const contributions: Contribution[] = payStatement.employer_contributions;
  let totalContributions: number = 0;
  for (let i = 0; i < contributions.length; i++) {
    const contribution: Contribution = contributions[i];
    totalContributions += contribution.amount;
  }
  return centsToUsd(totalContributions);
};

export const centsToUsd = (cents: number) => {
  return (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
};

export const getEmployeeById = (directory: any, employeeId: string) => {
  const emptyEmployeeObject = {
    first_name: '',
    last_name: '',
    middle_name: '',
  };
  return (
    directory.individuals.find(
      (employee: { id: string }) => employee.id === employeeId
    ) || emptyEmployeeObject
  );
};

export const prepareCSV = (
  payStatements: PayStatement[],
  directory: Directory
) => {
  const arr = [];
  for (let i = 0; i < payStatements.length; i++) {
    const payStatement: PayStatement = payStatements[i];

    const employeeObject: any = getEmployeeById(
      directory,
      payStatement.individual_id
    );

    const employee: CsvRow = {
      id: payStatement.individual_id,
      name: `${employeeObject.first_name} ${employeeObject.last_name}`,
      date: payStatement.pay_date, //TODO: Get this day from the employerPaymentCall and add to paystatment data
      payrollType: getPayrollTypeFromPayStatement(payStatement),
      totalHours: getTotalHoursFromPayStatement(payStatement),
      grossPay: centsToUsd(payStatement.gross_pay.amount),
      netPay: centsToUsd(payStatement.net_pay.amount),
      earningsSalary: getEarningsByType(payStatement, EarningType.Salary),
      earningsWage: getEarningsByType(payStatement, EarningType.Wage),
      earningsReimbursement: getEarningsByType(
        payStatement,
        EarningType.Reimbursement
      ),
      earningsOvertime: getEarningsByType(payStatement, EarningType.Overtime),
      earningsSeverance: getEarningsByType(payStatement, EarningType.Severance),
      earningsDouble: getEarningsByType(
        payStatement,
        EarningType.DoubleOvertime
      ),
      earningsPTO: getEarningsByType(payStatement, EarningType.Pto),
      earningsSick: getEarningsByType(payStatement, EarningType.Sick),
      earningBonus: getEarningsByType(payStatement, EarningType.Bonus),
      earningsComission: getEarningsByType(payStatement, EarningType.Comission),
      earningsTips: getEarningsByType(payStatement, EarningType.Tips),
      earnings1099: getEarningsByType(payStatement, EarningType._1099),
      earningsOther: getEarningsByType(payStatement, EarningType.Other),
      earningsNull: getEarningsByType(payStatement, EarningType.Null),
      earningsTotal: getTotalEarnings(payStatement),
      taxesState: getTaxesByType(payStatement, TaxType.State),
      taxesFederal: getTaxesByType(payStatement, TaxType.Federal),
      taxesLocal: getTaxesByType(payStatement, TaxType.Local),
      taxesFica: getTaxesByType(payStatement, TaxType.Fica),
      taxesNull: getTaxesByType(payStatement, TaxType.Null),
      taxesTotal: getTotalTaxes(payStatement),
      deductions401k: getDeductionsByType(payStatement, DeductionType._401K),
      deductions401kRoth: getDeductionsByType(
        payStatement,
        DeductionType._401k_roth
      ),
      deductions403b: getDeductionsByType(payStatement, DeductionType._403b),
      deductions403bRoth: getDeductionsByType(
        payStatement,
        DeductionType._403b_roth
      ),
      deductions457: getDeductionsByType(payStatement, DeductionType._457),
      deductions457Roth: getDeductionsByType(
        payStatement,
        DeductionType._457_roth
      ),
      deductions_s125Medical: getDeductionsByType(
        payStatement,
        DeductionType._s125_medical
      ),
      deductions_s125Dental: getDeductionsByType(
        payStatement,
        DeductionType._s125_dental
      ),
      deductions_s125Vision: getDeductionsByType(
        payStatement,
        DeductionType._s125_vision
      ),
      deductionsHsaPre: getDeductionsByType(
        payStatement,
        DeductionType.hsa_pre
      ),
      deductionsHsaPost: getDeductionsByType(
        payStatement,
        DeductionType.hsa_post
      ),
      deductionsFsaMedical: getDeductionsByType(
        payStatement,
        DeductionType.fsa_medical
      ),
      deductionsFasDependentCare: getDeductionsByType(
        payStatement,
        DeductionType.fsa_dependent_care
      ),
      deductions_SimpleIra: getDeductionsByType(
        payStatement,
        DeductionType.simple_ira
      ),
      deductions_Simple: getDeductionsByType(
        payStatement,
        DeductionType.simple
      ),
      deductionsCommuter: getDeductionsByType(
        payStatement,
        DeductionType.commuter
      ),
      deductionsCommuterPostTax: getDeductionsByType(
        payStatement,
        DeductionType.custom_post_tax
      ),
      deductionsCustomPreTax: getDeductionsByType(
        payStatement,
        DeductionType.custom_pre_tax
      ),
      deductionsNull: getDeductionsByType(payStatement, DeductionType.Null),
      deductionsTotal: getTotalDeductions(payStatement),
      contributions401k: getContributionsByType(
        payStatement,
        ContributionType._401k
      ),
      contributions401kRoth: getContributionsByType(
        payStatement,
        ContributionType._401k_roth
      ),
      contributions401kLoan: getContributionsByType(
        payStatement,
        ContributionType._401k_loan
      ),
      contributions403b: getContributionsByType(
        payStatement,
        ContributionType._403b
      ),
      contributions403bRoth: getContributionsByType(
        payStatement,
        ContributionType._403b_roth
      ),
      contributions457: getContributionsByType(
        payStatement,
        ContributionType._457
      ),
      contributions457Roth: getContributionsByType(
        payStatement,
        ContributionType._457_roth
      ),
      contributions_s125Medical: getContributionsByType(
        payStatement,
        ContributionType._s125_medical
      ),
      contributions_s125Dental: getContributionsByType(
        payStatement,
        ContributionType._s125_dental
      ),
      contributions_s125Vision: getContributionsByType(
        payStatement,
        ContributionType._s125_vision
      ),
      contributionsHsaPre: getContributionsByType(
        payStatement,
        ContributionType.hsa_pre
      ),
      contributionsHsaPost: getContributionsByType(
        payStatement,
        ContributionType.hsa_post
      ),
      contributionsFsaMedical: getContributionsByType(
        payStatement,
        ContributionType.fsa_medical
      ),
      contributionsFsaDependentCare: getContributionsByType(
        payStatement,
        ContributionType.fsa_dependent_care
      ),
      contributionsSimpleIra: getContributionsByType(
        payStatement,
        ContributionType.simple_ira
      ),
      contributionsSimple: getContributionsByType(
        payStatement,
        ContributionType.simple
      ),
      contributionsCommuter: getContributionsByType(
        payStatement,
        ContributionType.commuter
      ),
      contributionsCustomPostTax: getContributionsByType(
        payStatement,
        ContributionType.custom_post_tax
      ),
      contributionsCustomPreTax: getContributionsByType(
        payStatement,
        ContributionType.custom_pre_tax
      ),
      contributionsNull: getContributionsByType(
        payStatement,
        ContributionType.Null
      ),
      contributionsTotal: getTotalContributions(payStatement),
    };
    arr.push(employee);
  }
  return arr;
};

//TYPES
export type CsvRow = {
  id: string;
  name: string;
  date?: string;
  payrollType: string;
  totalHours: string;
  grossPay: string;
  netPay: string;
  earningsSalary: string;
  earningsWage: string;
  earningsReimbursement: string;
  earningsOvertime: string;
  earningsSeverance: string;
  earningsDouble: string;
  earningsPTO: string;
  earningsSick: string;
  earningBonus: string;
  earningsComission: string;
  earningsTips: string;
  earnings1099: string;
  earningsOther: string;
  earningsNull: string;
  earningsTotal: string;
  taxesState: string;
  taxesFederal: string;
  taxesLocal: string;
  taxesFica: string;
  taxesNull: string;
  taxesTotal: string;
  deductions401k: string;
  deductions401kRoth: string;
  deductions403b: string;
  deductions403bRoth: string;
  deductions457: string;
  deductions457Roth: string;
  deductions_s125Medical: string;
  deductions_s125Dental: string;
  deductions_s125Vision: string;
  deductionsHsaPre: string;
  deductionsHsaPost: string;
  deductionsFsaMedical: string;
  deductionsFasDependentCare: string;
  deductions_SimpleIra: string;
  deductions_Simple: string;
  deductionsCommuter: string;
  deductionsCommuterPostTax: string;
  deductionsCustomPreTax: string;
  deductionsNull: string;
  deductionsTotal: string;
  contributions401k: string;
  contributions401kRoth: string;
  contributions401kLoan: string;
  contributions403b: string;
  contributions403bRoth: string;
  contributions457: string;
  contributions457Roth: string;
  contributions_s125Medical: string;
  contributions_s125Dental: string;
  contributions_s125Vision: string;
  contributionsHsaPre: string;
  contributionsHsaPost: string;
  contributionsFsaMedical: string;
  contributionsFsaDependentCare: string;
  contributionsSimpleIra: string;
  contributionsSimple: string;
  contributionsCommuter: string;
  contributionsCustomPostTax: string;
  contributionsCustomPreTax: string;
  contributionsNull: string;
  contributionsTotal: string;
};

//INTERFACES
export interface SmartErcError {
  statusCode: number;
  error: any;
  message?: string;
}

export interface PayStatement {
  individual_id: string;
  type: string;
  payment_method: string;
  gross_pay: Pay;
  net_pay: Pay;
  total_hours: number;
  earnings: Earning[];
  taxes: Tax[];
  employee_deductions: Earning[];
  employer_contributions: Earning[];
  pay_date?: string;
}

export interface Item {
  name: string;
  amount: number;
  type: string;
  hours?: number;
  currency: Currency;
  pre_tax?: boolean;
  employer?: boolean;
}

export interface Earning extends Item {}
export enum EarningType {
  Salary = 'salary',
  Wage = 'wage',
  Reimbursement = 'reimbursement',
  Overtime = 'overtime',
  Severance = 'severance',
  DoubleOvertime = 'double_overtime',
  Pto = 'pto',
  Sick = 'sick',
  Bonus = 'bonus',
  Comission = 'comission',
  Tips = 'tips',
  _1099 = '1099',
  Other = 'other',
  Null = 'null',
}

export interface Tax extends Item {}
export enum TaxType {
  State = 'state',
  Federal = 'federal',
  Local = 'local',
  Fica = 'fica',
  Null = 'null',
}

export interface Deduction extends Item {}
export enum DeductionType {
  _401K = '401k',
  _401k_roth = '401k_roth',
  _401k_loan = '401k_loan',
  _403b = '403b',
  _403b_roth = '403b_roth',
  _457 = '457',
  _457_roth = '457_roth',
  _s125_medical = 's125_medical',
  _s125_dental = 's125_dental',
  _s125_vision = 's125_vision',
  hsa_pre = 'hsa_pre',
  hsa_post = 'hsa_post',
  fsa_medical = 'fsa_medical',
  fsa_dependent_care = 'fsa_dependent_care',
  simple_ira = 'simple_ira',
  simple = 'simple',
  commuter = 'commuter',
  custom_post_tax = 'custom_post_tax',
  custom_pre_tax = 'custom_pre_tax',
  Null = 'null',
}

export interface Contribution extends Item {}
export enum ContributionType {
  _401k = '401k',
  _401k_roth = '401k_roth',
  _401k_loan = '401k_loan',
  _403b = '403b',
  _403b_roth = '403b_roth',
  _457 = '457',
  _457_roth = '457_roth',
  _s125_medical = 's125_medical',
  _s125_dental = 's125_dental',
  _s125_vision = 's125_vision',
  hsa_pre = 'hsa_pre',
  hsa_post = 'hsa_post',
  fsa_medical = 'fsa_medical',
  fsa_dependent_care = 'fsa_dependent_care',
  simple_ira = 'simple_ira',
  simple = 'simple',
  commuter = 'commuter',
  custom_post_tax = 'custom_post_tax',
  custom_pre_tax = 'custom_pre_tax',
  Null = 'null',
}

export interface Pay {
  amount: number;
  currency: string;
}

export interface Payroll {
  id: string;
  individual_ids: string[];
  pay_period: PayPeriod;
  pay_date: string;
  debit_date: string;
  gross_pay: CompanyDebit;
  net_pay: CompanyDebit;
  company_debit: CompanyDebit;
  employer_taxes: CompanyDebit;
  employee_taxes: CompanyDebit;
}

export interface CompanyDebit {
  amount: number;
  currency: string;
}

// export enum Currency {
//   Usd = "usd",
// }

export interface PayPeriod {
  start_date: string;
  end_date: string;
}

export interface Directory {
  paging: Paging;
  individuals: Individual[];
}

export interface Individual {
  id: string;
  first_name: string;
  last_name: string;
  middle_name: null;
  department: Department;
  manager: Manager | null;
  is_active: boolean;
}

// export enum Name {
//     Gtm = "GTM",
//     Product = "Product",
//     Support = "Support",
// }

export interface Manager {
  id: string;
}

export interface Paging {
  count: number;
  offset: number;
}

export interface PayRollPeriod {
  payment_id: string;
  code: number;
  body: Body;
}

export interface Body {
  paging: Paging;
  pay_statements: PayStatement[];
}

export interface Paging {
  count: number;
  offset: number;
}

export enum Currency {
  Usd = 'usd',
}

export interface Pay {
  amount: number;
  currency: string;
}

// export enum PaymentMethod {
//   DirectDeposit = "direct_deposit",
// }

// export enum PayStatementType {
//   RegularPayroll = "regular_payroll",
// }

export interface Payment {
  id: string;
  pay_period: {
    start_date: string;
    end_date: string;
  };
  pay_date: string;
  debit_date: string;
  company_debit: {
    amount: number;
    currency: string;
  };
  gross_pay: {
    amount: number;
    currency: string;
  };
  net_pay: {
    amount: number;
    currency: string;
  };
  employer_taxes: {
    amount: number;
    currency: string;
  };
  employee_taxes: {
    amount: number;
    currency: string;
  };
  individual_ids: string[];
}

export interface Company {
  id: string;
  legal_name: string;
  entity: {
    type: string;
    subtype: string;
  };
  ein: string;
  primary_email: string;
  primary_phone_number: string;
  departments: Department[];
  locations: Location[];
  accounts: Account[];
}

export interface Department {
  name: string;
  parent: Department | null;
}

export interface Location {
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Account {
  routing_number: string;
  account_name: string;
  institution_name: string;
  account_type: string;
  account_number: string;
}
