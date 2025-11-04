import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import hubspot from '../services/hubspot';

const router = express.Router();

const validateRequestBody = [
  // form fields
  body('firstname_dsh').isString(),
  body('lastname_dsh').isString(),
  body('company_phone_dsh').isString(),
  // body('phone').isString(),
  body('title_dsh').isString(),
  body('legaltitle_dsh').isString(),
  body('legal_company_name_dsh').isString(),
  body('fein_dsh').isString(),
  body('pointofcontact_dsh').isString(),
  body('streetaddress_dsh').isString(),
  body('unitnumber_dsh').isString(),
  body('city_dsh').isString(),
  body('state_dsh').isString(),
  body('zip_dsh').isString(),
  body('business_unitnumber_dsh').isString(),
  body('businessaddress_dsh').isString(),
  body('business_city_dsh').isString(),
  body('business_state_dsh').isString(),
  body('business_zip_dsh').isString(),
  body('emailforlegalnotices_dsh').isString(),
  body('isowner_dsh').isString(),
  body('filedbefore_dsh').isString(),
  body('filed2020q2_dsh').isString(),
  body('filed2020q3_dsh').isString(),
  body('filed2020q4_dsh').isString(),
  body('filed2021q1_dsh').isString(),
  body('filed2021q2_dsh').isString(),
  body('filed2021q3_dsh').isString(),
  body('filed2021q4_dsh').isString(),
  body('numemployees2019_dsh').isString(),
  body('numemployees2020_dsh').isString(),
  body('numemployees2021_dsh').isString(),
  body('taxform_dsh').isString(),
  body('fiscalyearend_dsh').isString(),
  body('firstyeartaxreturn_dsh').isString(),
  // docusign
  body('docusign__signer__email').isEmail(),
  body('docusign__signer__first_name').isString(),
  body('docusign__signer__full_name').isString(),
  body('docusign__signer__last_name').isString(),
  body('docusign__signer__phone_number').isString(),
  body('docusign__signer__title').isString(),
  body('docusign_city').isString(),
  body('docusign_ein_tin').isString(),
  body('docusign_legal_company_name').isString(),
  body('docusign_postal_code').isString(),
  body('docusign_state_region__select_').isString(),
  body('docusign_street_address').isString(),
  body('docusign_street_address2').isString(),
  body('docusign_point_of_contact_for_legal_notices').isString(),
  body('docusign_email_for_poc_for_legal_notices').isString(),
  // taxstatus
  body('taxstatus_individual_firstname').isString(),
  body('taxstatus_individual_lastname').isString(),
  body('taxstatus_individual_email').isEmail(),
  body('taxstatus_individual_mobile').isString(),
  body('taxstatus_business_fein').isString(),
  body('taxstatus_business_phone').isString(),
  body('taxstatus_business_businessname').isString(),
  body('taxstatus_business_title').isString(),
  body('taxstatus_business_fiscal').isString(),
  body('taxstatus_business_street').isString(),
  body('taxstatus_business_city').isString(),
  body('taxstatus_business_state').isString(),
  body('taxstatus_business_zip').isString(),
  body('taxstatus_business_zip').isString(),
  body('dashboard_current_step').isString(),

  // Check for validation errors
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

router.post('/', validateRequestBody, async (req: Request, res: Response) => {
  const contact = await hubspot.updateContact(req.user.email, req.body);
  res.status(200).json({
    contact,
  });
});

export default router;
