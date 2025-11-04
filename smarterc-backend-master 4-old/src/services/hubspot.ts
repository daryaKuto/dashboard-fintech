import axios from 'axios';
import config from '../config';
import { Contact } from '../types';

export interface HubspotContactProperty {
  property: string;
  value: string;
}
interface HubspotContact {
  properties: HubspotContactProperty[];
  json: string;
}

const normalizeContactForHubspot = (data: Partial<Contact>): HubspotContact => {
  const properties = Object.entries(data).map(([property, value]) => ({
    property,
    value,
  }));

  return { properties, json: 'true' };
};

const normalizeContactFromHubspot = (data: HubspotContactProperty[]) => {
  return Object.entries(data).reduce((acc, [k, v]) => {
    acc[k as keyof Contact] = v.value;
    return acc;
  }, {} as Contact);
};

export const BASE_URL = 'https://api.hubapi.com';

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${config.HUBSPOT_BEARER_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

const getContact = async (email: string) => {
  const res = await client.get(
    `${BASE_URL}/contacts/v1/search/query?q=${email}}`
  );

  return res.data.contacts[0]?.properties
    ? normalizeContactFromHubspot(res.data.contacts[0].properties)
    : null;
};

const updateContact = async (email: string, body: Partial<Contact>) => {
  const res = await client.post(
    `${BASE_URL}/contacts/v1/contact/createOrUpdate/email/${email}`,
    normalizeContactForHubspot(body)
  );
  return res.data;
};

export default {
  getContact,
  updateContact,
  // getContactByDocusignEnvelopeId,
};
