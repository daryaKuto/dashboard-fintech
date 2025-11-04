@echo off
setlocal EnableDelayedExpansion

rem HubSpot Access Token
set ACCESS_TOKEN=your_access_token_here

rem Endpoint URL for creating contact properties
set ENDPOINT_URL=https://api.hubapi.com/properties/v1/contacts/properties

rem Define properties list
set "PROPERTIES[0]={\"name\":\"firstname_dsh\",\"label\":\"Firstname Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[1]={\"name\":\"lastname_dsh\",\"label\":\"Lastname Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[2]={\"name\":\"company_phone_dsh\",\"label\":\"Company Phone Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[3]={\"name\":\"title_dsh\",\"label\":\"Title Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[4]={\"name\":\"legaltitle_dsh\",\"label\":\"Legaltitle Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[5]={\"name\":\"legal_company_name_dsh\",\"label\":\"Legal Company Name Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[6]={\"name\":\"fein_dsh\",\"label\":\"Fein Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[7]={\"name\":\"pointofcontact_dsh\",\"label\":\"Pointofcontact Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[8]={\"name\":\"streetaddress_dsh\",\"label\":\"Streetaddress Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[9]={\"name\":\"unitnumber_dsh\",\"label\":\"Unitnumber Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[10]={\"name\":\"city_dsh\",\"label\":\"City Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[11]={\"name\":\"state_dsh\",\"label\":\"State Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[12]={\"name\":\"zip_dsh\",\"label\":\"Zip Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[13]={\"name\":\"business_unitnumber_dsh\",\"label\":\"Business Unitnumber Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[14]={\"name\":\"businessaddress_dsh\",\"label\":\"Businessaddress Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[15]={\"name\":\"business_city_dsh\",\"label\":\"Business City Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[16]={\"name\":\"business_state_dsh\",\"label\":\"Business State Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[17]={\"name\":\"business_zip_dsh\",\"label\":\"Business Zip Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[18]={\"name\":\"emailforlegalnotices_dsh\",\"label\":\"Emailforlegalnotices Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[19]={\"name\":\"isowner_dsh\",\"label\":\"Isowner Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[20]={\"name\":\"filedbefore_dsh\",\"label\":\"Filedbefore Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[21]={\"name\":\"filed2020q2_dsh\",\"label\":\"Filed2020q2 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[22]={\"name\":\"filed2020q3_dsh\",\"label\":\"Filed2020q3 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[23]={\"name\":\"filed2020q4_dsh\",\"label\":\"Filed2020q4 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[24]={\"name\":\"filed2021q1_dsh\",\"label\":\"Filed2021q1 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[25]={\"name\":\"filed2021q2_dsh\",\"label\":\"Filed2021q2 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[26]={\"name\":\"filed2021q3_dsh\",\"label\":\"Filed2021q3 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[27]={\"name\":\"filed2021q4_dsh\",\"label\":\"Filed2021q4 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[28]={\"name\":\"numemployees2019_dsh\",\"label\":\"Numemployees2019 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[29]={\"name\":\"numemployees2020_dsh\",\"label\":\"Numemployees2020 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[30]={\"name\":\"numemployees2021_dsh\",\"label\":\"Numemployees2021 Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[31]={\"name\":\"taxform_dsh\",\"label\":\"Taxform Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[32]={\"name\":\"fiscalyearend_dsh\",\"label\":\"Fiscalyearend Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[33]={\"name\":\"firstyeartaxreturn_dsh\",\"label\":\"Firstyeartaxreturn Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[34]={\"name\":\"docusign__signer__email\",\"label\":\"Docusign  Signer  Email\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[35]={\"name\":\"docusign__signer__first_name\",\"label\":\"Docusign  Signer  First Name\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[36]={\"name\":\"docusign__signer__full_name\",\"label\":\"Docusign  Signer  Full Name\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[37]={\"name\":\"docusign__signer__last_name\",\"label\":\"Docusign  Signer  Last Name\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[38]={\"name\":\"docusign__signer__phone_number\",\"label\":\"Docusign  Signer  Phone Number\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[39]={\"name\":\"docusign__signer__title\",\"label\":\"Docusign  Signer  Title\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[40]={\"name\":\"docusign_city\",\"label\":\"Docusign City\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[41]={\"name\":\"docusign_ein_tin\",\"label\":\"Docusign Ein Tin\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[42]={\"name\":\"docusign_legal_company_name\",\"label\":\"Docusign Legal Company Name\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[43]={\"name\":\"docusign_postal_code\",\"label\":\"Docusign Postal Code\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[44]={\"name\":\"docusign_state_region__select_\",\"label\":\"Docusign State Region  Select \",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[45]={\"name\":\"docusign_street_address\",\"label\":\"Docusign Street Address\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[46]={\"name\":\"docusign_street_address2\",\"label\":\"Docusign Street Address2\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[47]={\"name\":\"docusign_point_of_contact_for_legal_notices\",\"label\":\"Docusign Point Of Contact For Legal Notices\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[48]={\"name\":\"docusign_email_for_poc_for_legal_notices\",\"label\":\"Docusign Email For Poc For Legal Notices\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[49]={\"name\":\"docusign_client_link\",\"label\":\"Docusign Client Link\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[50]={\"name\":\"docusign_negotiated_fee__\",\"label\":\"Docusign Negotiated Fee  \",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[51]={\"name\":\"docusign_envelope_id\",\"label\":\"Docusign Envelope Id\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[52]={\"name\":\"docusign_envelope_status\",\"label\":\"Docusign Envelope Status\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Docusign\"}"
set "PROPERTIES[53]={\"name\":\"taxstatus_individual_firstname\",\"label\":\"Taxstatus Individual Firstname\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[54]={\"name\":\"taxstatus_individual_lastname\",\"label\":\"Taxstatus Individual Lastname\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[55]={\"name\":\"taxstatus_individual_email\",\"label\":\"Taxstatus Individual Email\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[56]={\"name\":\"taxstatus_individual_mobile\",\"label\":\"Taxstatus Individual Mobile\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[57]={\"name\":\"taxstatus_business_fein\",\"label\":\"Taxstatus Business Fein\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[58]={\"name\":\"taxstatus_business_phone\",\"label\":\"Taxstatus Business Phone\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[59]={\"name\":\"taxstatus_business_businessname\",\"label\":\"Taxstatus Business Businessname\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[60]={\"name\":\"taxstatus_business_title\",\"label\":\"Taxstatus Business Title\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[61]={\"name\":\"taxstatus_business_fiscal\",\"label\":\"Taxstatus Business Fiscal\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[62]={\"name\":\"taxstatus_business_street\",\"label\":\"Taxstatus Business Street\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[63]={\"name\":\"taxstatus_business_city\",\"label\":\"Taxstatus Business City\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[64]={\"name\":\"taxstatus_business_state\",\"label\":\"Taxstatus Business State\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[65]={\"name\":\"taxstatus_business_zip\",\"label\":\"Taxstatus Business Zip\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[66]={\"name\":\"taxstatus_consent_status\",\"label\":\"Taxstatus Consent Status\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[67]={\"name\":\"taxstatus_consent_link_dsh\",\"label\":\"Taxstatus Consent Link Dsh\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for Tax Status\"}"
set "PROPERTIES[68]={\"name\":\"dashboard_current_step\",\"label\":\"Dashboard Current Step\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Contact field\"}"
set "PROPERTIES[69]={\"name\":\"fileinvite_invite_id\",\"label\":\"Fileinvite Invite Id\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for File Invite\"}"
set "PROPERTIES[70]={\"name\":\"fileinvite_invite_status\",\"label\":\"Fileinvite Invite Status\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for File Invite\"}"
set "PROPERTIES[71]={\"name\":\"fileinvite_contact_id\",\"label\":\"Fileinvite Contact Id\",\"type\":\"string\",\"fieldType\":\"text\",\"groupName\":\"dashboard\",\"description\":\"Field for File Invite\"}"

rem Read properties from PROPERTIES array
echo Starting script...
for /l %%i in (0,1,68) do (
    set PROPERTY=!PROPERTIES[%%i]!
    echo Attempting to create property: !PROPERTY!
    call :CreateProperty
    rem Introduce a delay of 1 second (1000 milliseconds)
    ping -n 2 127.0.0.1 > nul
)

echo All properties creation attempted
exit /b 0

:CreateProperty
echo Creating property: !PROPERTY!
rem Use curl with error handling
set "RESPONSE="
for /f "tokens=1,2,3" %%A in ('curl -sSf -w "%%{http_code}" -X POST "%ENDPOINT_URL%" --header "Authorization: Bearer %ACCESS_TOKEN%" -H "Content-Type: application/json" -d "!PROPERTY!" 2^>^&1') do (
    set "RESPONSE_STATUS=%%A"
    set "RESPONSE_BODY=%%C"
)
if "%RESPONSE_STATUS%" equ "200" (
    echo Property created successfully: !PROPERTY!
    exit /b 0
) else (
    echo Failed to create property: !PROPERTY! - HTTP Status: %RESPONSE_STATUS% - Response Body: %RESPONSE_BODY%
    exit /b 1
)
