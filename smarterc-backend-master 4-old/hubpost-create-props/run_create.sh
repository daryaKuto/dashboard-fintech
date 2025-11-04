#!/bin/bash

# HubSpot OAuth Access Token
ACCESS_TOKEN="your_access_token_here"

# Endpoint URL for creating contact properties
ENDPOINT_URL="https://api.hubapi.com/properties/v1/contacts/properties"

# Set the option to stop the script execution if any command returns a non-zero exit status
set -e

# Define properties as a Bash array
properties=(
    '{"name":"firstname_dsh","label":"Firstname Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"lastname_dsh","label":"Lastname Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"company_phone_dsh","label":"Company Phone Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"title_dsh","label":"Title Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"legaltitle_dsh","label":"Legaltitle Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"legal_company_name_dsh","label":"Legal Company Name Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"fein_dsh","label":"Fein Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"pointofcontact_dsh","label":"Pointofcontact Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"streetaddress_dsh","label":"Streetaddress Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"unitnumber_dsh","label":"Unitnumber Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"city_dsh","label":"City Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"state_dsh","label":"State Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"zip_dsh","label":"Zip Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"business_unitnumber_dsh","label":"Business Unitnumber Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"businessaddress_dsh","label":"Businessaddress Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"business_city_dsh","label":"Business City Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"business_state_dsh","label":"Business State Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"business_zip_dsh","label":"Business Zip Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"emailforlegalnotices_dsh","label":"Emailforlegalnotices Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"isowner_dsh","label":"Isowner Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filedbefore_dsh","label":"Filedbefore Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2020q2_dsh","label":"Filed2020q2 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2020q3_dsh","label":"Filed2020q3 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2020q4_dsh","label":"Filed2020q4 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2021q1_dsh","label":"Filed2021q1 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2021q2_dsh","label":"Filed2021q2 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2021q3_dsh","label":"Filed2021q3 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"filed2021q4_dsh","label":"Filed2021q4 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"numemployees2019_dsh","label":"Numemployees2019 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"numemployees2020_dsh","label":"Numemployees2020 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"numemployees2021_dsh","label":"Numemployees2021 Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"taxform_dsh","label":"Taxform Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"fiscalyearend_dsh","label":"Fiscalyearend Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"firstyeartaxreturn_dsh","label":"Firstyeartaxreturn Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"docusign__signer__email","label":"Docusign  Signer  Email","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign__signer__first_name","label":"Docusign  Signer  First Name","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign__signer__full_name","label":"Docusign  Signer  Full Name","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign__signer__last_name","label":"Docusign  Signer  Last Name","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign__signer__phone_number","label":"Docusign  Signer  Phone Number","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign__signer__title","label":"Docusign  Signer  Title","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_city","label":"Docusign City","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_ein_tin","label":"Docusign Ein Tin","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_legal_company_name","label":"Docusign Legal Company Name","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_postal_code","label":"Docusign Postal Code","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_state_region__select_","label":"Docusign State Region  Select ","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_street_address","label":"Docusign Street Address","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_street_address2","label":"Docusign Street Address2","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_point_of_contact_for_legal_notices","label":"Docusign Point Of Contact For Legal Notices","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_email_for_poc_for_legal_notices","label":"Docusign Email For Poc For Legal Notices","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_client_link","label":"Docusign Client Link","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_negotiated_fee__","label":"Docusign Negotiated Fee  ","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_envelope_id","label":"Docusign Envelope Id","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"docusign_envelope_status","label":"Docusign Envelope Status","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Docusign"}'
    '{"name":"taxstatus_individual_firstname","label":"Taxstatus Individual Firstname","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_individual_lastname","label":"Taxstatus Individual Lastname","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_individual_email","label":"Taxstatus Individual Email","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_individual_mobile","label":"Taxstatus Individual Mobile","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_fein","label":"Taxstatus Business Fein","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_phone","label":"Taxstatus Business Phone","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_businessname","label":"Taxstatus Business Businessname","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_title","label":"Taxstatus Business Title","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_fiscal","label":"Taxstatus Business Fiscal","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_street","label":"Taxstatus Business Street","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_city","label":"Taxstatus Business City","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_state","label":"Taxstatus Business State","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_business_zip","label":"Taxstatus Business Zip","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_consent_status","label":"Taxstatus Consent Status","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"taxstatus_consent_link_dsh","label":"Taxstatus Consent Link Dsh","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for Tax Status"}'
    '{"name":"dashboard_current_step","label":"Dashboard Current Step","type":"string","fieldType":"text","groupName":"dashboard","description":"Contact field"}'
    '{"name":"fileinvite_invite_id","label":"Fileinvite Invite Id","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for File Invite"}'
    '{"name":"fileinvite_invite_status","label":"Fileinvite Invite Status","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for File Invite"}'
    '{"name":"fileinvite_contact_id","label":"Fileinvite Contact Id","type":"string","fieldType":"text","groupName":"dashboard","description":"Field for File Invite"}'
)


# Loop through the properties and create them
for property in "${properties[@]}"; do
    if ! response=$(curl -sSf -X POST "${ENDPOINT_URL}" \
        -H "Authorization: Bearer ${ACCESS_TOKEN}" \
        -H "Content-Type: application/json" \
        -d "$property" \
        2>&1); then
        echo "Failed to create property: $property" >&2
        echo "Error message: $response" >&2
        exit 1
    fi
    # Sleep for 100 ms after each request
    sleep 0.1
done

# If the script reaches this point, all properties were created successfully
echo "All properties created successfully"
