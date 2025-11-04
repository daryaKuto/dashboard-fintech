import fs from 'fs';

const propNames = [
  'firstname_dsh',
  'lastname_dsh',
  'company_phone_dsh',
  'title_dsh',
  'legaltitle_dsh',
  'legal_company_name_dsh',
  'fein_dsh',
  'pointofcontact_dsh',
  'streetaddress_dsh',
  'unitnumber_dsh',
  'city_dsh',
  'state_dsh',
  'zip_dsh',
  'business_unitnumber_dsh',
  'businessaddress_dsh',
  'business_city_dsh',
  'business_state_dsh',
  'business_zip_dsh',
  'emailforlegalnotices_dsh',
  'isowner_dsh',
  'filedbefore_dsh',
  'filed2020q2_dsh',
  'filed2020q3_dsh',
  'filed2020q4_dsh',
  'filed2021q1_dsh',
  'filed2021q2_dsh',
  'filed2021q3_dsh',
  'filed2021q4_dsh',
  'numemployees2019_dsh',
  'numemployees2020_dsh',
  'numemployees2021_dsh',
  'taxform_dsh',
  'fiscalyearend_dsh',
  'firstyeartaxreturn_dsh',
  'docusign__signer__email',
  'docusign__signer__first_name',
  'docusign__signer__full_name',
  'docusign__signer__last_name',
  'docusign__signer__phone_number',
  'docusign__signer__title',
  'docusign_city',
  'docusign_ein_tin',
  'docusign_legal_company_name',
  'docusign_postal_code',
  'docusign_state_region__select_',
  'docusign_street_address',
  'docusign_street_address2',
  'docusign_point_of_contact_for_legal_notices',
  'docusign_email_for_poc_for_legal_notices',
  'docusign_client_link',
  'docusign_negotiated_fee__',
  'docusign_envelope_id',
  'docusign_envelope_status',
  'taxstatus_individual_firstname',
  'taxstatus_individual_lastname',
  'taxstatus_individual_email',
  'taxstatus_individual_mobile',
  'taxstatus_business_fein',
  'taxstatus_business_phone',
  'taxstatus_business_businessname',
  'taxstatus_business_title',
  'taxstatus_business_fiscal',
  'taxstatus_business_street',
  'taxstatus_business_city',
  'taxstatus_business_state',
  'taxstatus_business_zip',
  'taxstatus_consent_status',
  'taxstatus_consent_link_dsh',
  'dashboard_current_step',
  'fileinvite_invite_id',
  'fileinvite_invite_status',
  'fileinvite_contact_id',
];

const generateDescription = (name: string) => {
  if (name.includes('docusign')) {
    return 'Field for Docusign';
  }

  if (name.includes('taxstatus')) {
    return 'Field for Tax Status';
  }

  if (name.includes('fileinvite')) {
    return 'Field for File Invite';
  }

  return 'Contact field';
};

const arr = propNames.map((p) => {
  return {
    name: p,
    label: p.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    type: 'string',
    fieldType: 'text',
    groupName: 'dashboard',
    description: generateDescription(p),
  };
});

fs.writeFileSync('sh.txt', arr.map((item) => JSON.stringify(item)).join('\n'));
fs.writeFileSync(
  'bat.txt',
  arr.map((item, i) => `PROPERTIES[${i}]=${JSON.stringify(item)}`).join('\n')
);
