### Repos

- Express app for BE API [smarterc-backend](https://github.com/SmartERCDashDev/smarterc-backend)
- FE React app [smarterc-frontend](https://github.com/SmartERCDashDev/smarterc-frontend)
- Websocket app [smarterc-ws](https://github.com/SmartERCDashDev/smarterc-ws)
- UI tests with playwright [smarterc-tests](https://github.com/SmartERCDashDev/smarterc-tests)

You can find gh action for deploying this app [here](.github/workflows/deploy-cloud-function-dev.yml)
The gh action deploys the app as cloud function to the Google Cloud Platform.

### Overview

There are 2 environments:

- development
- production

Express app entrypoint [src/index.ts](src/index.ts)
Services `./src/services/`
Controllers `./src/controllers/`
Middlewares `./src/middlewares/`

### Setup for gcp

Service account with premissions for:

- Artifact Registry Reader
- Cloud Functions Admin
- Secret Manager Admin
- Pub/Sub Admin
- cloudrun admin
- artifact registry
- Service Account Token Creator
- Firestore Service Agent

You can add permissions one by one per resource for limiting permissions

The BE application has integrations with:

- hubspot
- docusign
- taxstatus
- fileinvite
- finch

You can find environment variables names in [.env.example](.env.example) file.
Create .env file and add env variables.
Create gha_creds.json in the root with credentials for your GCP service account. Don't worry this file is added to .gitignore

### Setup places api in GCP

add env var

```
GOOGLE_PLACES_API_KEY
```

### Setup auth0.com

[/docs/auth0.md](/docs/auth0.md)

Create SPA and Custom API
Add env vars

```
AUTH0_API_IDENTIFIER
AUTH0_CLIENT_SECRET
AUTH0_CLIENT_ID
AUTH0_SPA_CLIENT_ID
AUTH0_DOMAIN
AUTH0_DB_NAME
AUTH0_DB_IDENTIFIER
```

### Setup hubspot

[documentation](https://legacydocs.hubspot.com/docs/methods/contacts/contacts-overview)
Add env variable

```
HUBSPOT_BEARER_TOKEN
```

### Setup Docusign

[/docs/docusign.md](/docs/docusign.md)

[quickstart] (https://developers.docusign.com/docs/esign-rest-api/quickstart/)
[documentation](https://developers.docusign.com/docs/esign-rest-api/)

1. Create docusign app in on your doucign developer dashboard and generate integration key
   Add env vars

```
DOCUSIGN_CLIENT_SECRET
DOCUSIGN_CLIENT_ID
DOCUSIGN_USER_ID
DOCUSIGN_ACCOUNT_ID
DOCUSIGN_AUTH_URL
DOCUSIGN_API_ENDPOINT
DOCUSIGN_BASIC_USER - docusign webhook endpoint requires BASIC auth
DOCUSIGN_BASIC_PASSWORD - password for basic auth
DOCUSIGN_TOKENS_SECRET_NAME - name of secret in GCP
DOCUSIGN_TEMPLATE_ID
FRONTEND_URL - url of the FE app
```

2. Configure webhook in Docusign dashboard with basic auth for `POST /api/docusign/hook` [controller](src/controllers/docusign.ts)
3. give consent for your app with link

Run you app locally
Go to

```
https://account-d.docusign.com/oauth/auth?response_type=code&scope=signature%20extended&client_id={DOCUSIGN_INTEGRATION_KEY}&redirect_uri=http://localhost:3001/api/docusign/callback
```

The app will create a secret in GCP.

### Setup taxstatus

[documentation](https://developer.taxstatus.com/Walkthrough)
Add env vars

```
TAX_STATUS_AUTH_SERVER
TAX_STATUS_CLIENT_ID
TAX_STATUS_COMPANY_ID
TAX_STATUS_CLIENT_SECRET
TAX_STATUS_SCOPE
TAX_STATUS_API_ENDPOINT
```

### Setup fileinvite

[/docs/fileinvite.md](/docs/fileinvite.md)

[fileinvite documentation](https://documentation.fileinvite.com/#authentication)
Retrieve an authentication token for your account.
Tokens response

```
{
    "token_type": "Bearer",
    "expires_in": 31536000,
    "access_token": "<access_token>",
    "refresh_token": "<refresh_token>"
}
```

Add expires_at to the object and save it as JSON string to GCP secret for fileinvite.
Typescript interface for tokens [FileinviteAuthResult](/src/services/fileinvite.ts)

env vars

```
FILEINVITE_CLIENT_ID
FILEINVITE_CLIENT_SECRET
FILEINVITE_API_ENDPOINT
FILEINVITE_TOKENS_SECRET_NAME
FILEINVITE_TEMPLATE_ID
FILEINVITE_BASIC_USER - basic auth for hook
FILEINVITE_BASIC_PASSWORD
```

### Setup Finch

[/docs/finch.md](/docs/finch.md)

```
FINCH_CLIENT_ID
FINCH_CLIENT_SECRET
FINCH_API_ENDPOINT
BUCKET_NAME
```

### Setup repo

Depending on requirements there is only one evironment was created for BE named development.
Add credentials of GCP service account as json key to secrets

```
GCP_CREDENTIALS
```

Add secrets

```
SERVICE_ACCOUNT
AUTH0_CLIENT_SECRET
HUBSPOT_BEARER_TOKEN
TAX_STATUS_CLIENT_SECRET
DOCUSIGN_CLIENT_SECRET
DOCUSIGN_TOKENS_SECRET_NAME
GOOGLE_PLACES_API_KEY
DOCUSIGN_BASIC_PASSWORD
FILEINVITE_CLIENT_SECRET
FILEINVITE_TOKENS_SECRET_NAME
FILEINVITE_BASIC_PASSWORD
FINCH_CLIENT_SECRET
```

Add variables

```
APP_ENV
AUTH0_API_IDENTIFIER
AUTH0_CLIENT_ID
AUTH0_DOMAIN
AUTH0_DB_NAME
AUTH0_DB_IDENTIFIER
TAX_STATUS_AUTH_SERVER
TAX_STATUS_CLIENT_ID
TAX_STATUS_COMPANY_ID
TAX_STATUS_SCOPE
TAX_STATUS_API_ENDPOINT
DOCUSIGN_CLIENT_ID
DOCUSIGN_USER_ID
DOCUSIGN_ACCOUNT_ID
DOCUSIGN_AUTH_URL
DOCUSIGN_API_ENDPOINT
DOCUSIGN_BASIC_USER
DOCUSIGN_TEMPLATE_ID
PROJECT_ID
TOPIC_NAME
DB_NAME
FILEINVITE_CLIENT_ID
FILEINVITE_API_ENDPOINT
FILEINVITE_TEMPLATE_ID
FRONTEND_URL
AUTH0_SPA_CLIENT_ID
FILEINVITE_BASIC_USER
FINCH_CLIENT_ID
FINCH_API_ENDPOINT
BUCKET_NAME
```
