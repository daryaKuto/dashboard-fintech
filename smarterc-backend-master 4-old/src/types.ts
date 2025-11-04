import { PubSubFunctionEvents } from './enums';

export interface SurveyFormValues {
  firstname_dsh: string;
  lastname_dsh: string;
  company_phone_dsh: string;
  title_dsh: string;
  legaltitle_dsh: string;
  legal_company_name_dsh: string;
  fein_dsh: string;
  pointofcontact_dsh: string;
  streetaddress_dsh: string;
  unitnumber_dsh: string;
  city_dsh: string;
  state_dsh: string;
  zip_dsh: string;
  business_unitnumber_dsh: string;
  businessaddress_dsh: string;
  business_city_dsh: string;
  business_state_dsh: string;
  business_zip_dsh: string;
  emailforlegalnotices_dsh: string;
  isowner_dsh: string;
  filedbefore_dsh: string;
  filed2020q2_dsh: string;
  filed2020q3_dsh: string;
  filed2020q4_dsh: string;
  filed2021q1_dsh: string;
  filed2021q2_dsh: string;
  filed2021q3_dsh: string;
  filed2021q4_dsh: string;
  numemployees2019_dsh: string;
  numemployees2020_dsh: string;
  numemployees2021_dsh: string;
  taxform_dsh: string;
  fiscalyearend_dsh: string;
  firstyeartaxreturn_dsh: string;
}

export interface Contact extends SurveyFormValues {
  docusign__signer__email: string;
  docusign__signer__first_name: string;
  docusign__signer__full_name: string;
  docusign__signer__last_name: string;
  docusign__signer__phone_number: string;
  docusign__signer__title: string;
  docusign_city: string;
  docusign_ein_tin: string;
  docusign_legal_company_name: string;
  docusign_postal_code: string;
  docusign_state_region__select_: string;
  docusign_street_address: string;
  docusign_street_address2: string;
  docusign_point_of_contact_for_legal_notices: string;
  docusign_email_for_poc_for_legal_notices: string;
  docusign_client_link?: string;
  docusign_negotiated_fee__?: string;
  docusign_envelope_id?: string;
  docusign_envelope_status?: string;
  taxstatus_individual_firstname: string;
  taxstatus_individual_lastname: string;
  taxstatus_individual_email: string;
  taxstatus_individual_mobile: string;
  taxstatus_business_fein: string;
  taxstatus_business_phone: string;
  taxstatus_business_businessname: string;
  taxstatus_business_title: string;
  taxstatus_business_fiscal: string;
  taxstatus_business_street: string;
  taxstatus_business_city: string;
  taxstatus_business_state: string;
  taxstatus_business_zip: string;
  taxstatus_consent_status?: string;
  taxstatus_consent_link_dsh?: string;
  dashboard_current_step: string;
  fileinvite_invite_id: string;
  fileinvite_invite_status: string;
  fileinvite_contact_id: string;
}

export interface HookEnvelopeEvent {
  event: string;
  apiVersion: string;
  uri: string;
  retryCount: number;
  configurationId: number;
  generatedDateTime: string;
  data: {
    accountId: string;
    userId: string;
    envelopeId: string;
  };
}

export interface UserEnvelopeEvent extends HookEnvelopeEvent {
  sub: string;
  email: string;
}

export interface FinchConnctedEvent {
  event: PubSubFunctionEvents.FINCH_CONNECTED;
  sub: string;
  email: string;
}
