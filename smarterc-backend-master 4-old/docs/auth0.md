1. Register Single-Page Web Applications. [https://auth0.com/docs/get-started/auth0-overview/create-applications/single-page-web-apps](https://auth0.com/docs/get-started/auth0-overview/create-applications/single-page-web-apps) and configure it
2. add custom api [https://auth0.com/docs/get-started/auth0-overview/set-up-apis](https://auth0.com/docs/get-started/auth0-overview/set-up-apis) and configure it, Machine-to-Machine application will be created automatically

3. go to Auth0 Management API and give permissions to your Machine-to-Machine app, also add permission for you custom api under permission

![permission-managment-api.png](/docs/permission-managment-api.png)

- also add permission for you custom api under permissions tab

![ppremissions-custom-api.png](/docs/ppremissions-custom-api.png)
premissions-custom-api

You can add the same scopes the Auth0 Management API has.

[https://auth0.com/docs/get-started/apis/scopes](https://auth0.com/docs/get-started/apis/scopes)

4. add env vars for SPA and Machine-to-Machine applications

```
AUTH0_API_IDENTIFIER
AUTH0_CLIENT_SECRET
AUTH0_CLIENT_ID
AUTH0_DOMAIN
AUTH0_DB_NAME
AUTH0_DB_IDENTIFIER
AUTH0_SPA_CLIENT_ID
```

AUTH0_DB_NAME and AUTH0_DB_IDENTIFIER you can find under Database Connections

![db-auth0.png](/docs/db-auth0.png)
