1. create a docusign developer account [here](https://developers.docusign.com/)
2. create an app through quickstart [https://developers.docusign.com/docs/esign-rest-api/quickstart/](https://developers.docusign.com/docs/esign-rest-api/quickstart/) or manually [https://developers.docusign.com/platform/configure-app/](https://developers.docusign.com/platform/configure-app/)
3. go to [https://admindemo.docusign.com/apps-and-keys](https://admindemo.docusign.com/apps-and-keys) and integration key

![Dashboard](/docs/apps-keys.png)

```
Save Account Base URI as DOCUSIGN_API_ENDPOINT env variable.
Save API User ID as DOCUSIGN_USER_ID env variable.
Save API Account ID as DOCUSIGN_ACCOUNT_ID env variable.
Save integration key as DOCUSIGN_CLIENT_ID env variable.
```

4. click Actions button -> edit
   Click Add secret key
   Save secret key as DOCUSIGN_CLIENT_SECRET env var

![secret key](/docs/secret-key.png)

5. go to Templates [https://apps-d.docusign.com/send/templates](https://apps-d.docusign.com/send/templates)

create template and add tabs to it
add Signer with role `Signer`

```
  docusign__signer__email
  docusign__signer__first_name
  docusign__signer__full_name
  docusign__signer__last_name
  docusign__signer__phone_number
  docusign__signer__title
  docusign_city
  docusign_ein_tin
  docusign_legal_company_name
  docusign_postal_code
  docusign_state_region__select_
  docusign_street_address
  docusign_street_address2
  docusign_point_of_contact_for_legal_notices
  docusign_email_for_poc_for_legal_notices
```

Save template id as DOCUSIGN_TEMPLATE_ID env var

6. got to [https://admindemo.docusign.com/connect](https://admindemo.docusign.com/connect) click add configuration and create a custom configuration

![create connect configuration](/docs/connect-add.png)

- add URL to Publish it's an URL of your api endpoint for the webhook

```
http://example.com/api/docusign/hook
```

- configure trigger event for Envelope Signed/Completed

![webhhok-trigger](/docs/webhhok-trigger-events.png)

- configure basic auth

![basic auth](/docs/basic.png)

save User Name and Password as env vars

```
DOCUSIGN_BASIC_USER
DOCUSIGN_BASIC_PASSWORD
```

7. add FRONTEND_URL to env vars

8. Create gha_creds.json in the root with credentials for your GCP service account. Don't worry this file is added to .gitignore

```
add name for gcp secret DOCUSIGN_TOKENS_SECRET_NAME env var
```

9. Run you app locally

```
Go to

https://account-d.docusign.com/oauth/auth?response_type=code&scope=signature%20extended&client_id={DOCUSIGN_INTEGRATION_KEY}&redirect_uri=http://localhost:3001/api/docusign/callback
```

The app will create a secret in GCP.

10. Create a pub/sub topic if you didn't it yet in GCP and save it's name as env also add project id env

```
TOPIC_NAME
PROJECT_ID
```

[Pub/sub service](/src/services/pubsub.ts)

check it

```
projects/${config.PROJECT_ID}/topics/${topicName}
```
