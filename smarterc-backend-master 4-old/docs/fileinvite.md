### Setup fileinvite

1. [documentation](https://documentation.fileinvite.com/#authentication)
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

```
  const expires_at = Math.floor(Date.now() / 1000) + Number(tokens.expires_in);
```

[File invite service](/src/services/fileinvite.ts)

add env var for GCP secret

```
FILEINVITE_TOKENS_SECRET_NAME
```

add api endpoint for api base url and asve it as env var

```
FILEINVITE_API_ENDPOINT
```

2. In the fileinvite dashboard go to Settings > API & Webhooks
   ![settings-fileinvite.png](/docs/settings-fileinvite.png)

There are Client ID and Client Secret
Store them to env vars

```
FILEINVITE_CLIENT_ID
FILEINVITE_CLIENT_SECRET
```

3. Crete a webhook

![hook-fileinvite](/docs/hook-fileinvite.png)

- add url for fileinvite api endpoint and triggers

```
http://example.com/api/fileinvite/hook
```

[Controller](/src/controllers/fileinvite.ts)

![hook-fileinvite2](/docs/hook-fileinvite2.png)

- Add Basic auth
  ![alt text](/docs/basic-fileinvite.png)

The user credentials are sent using the HTTP Authorization header. The header is constructed as follows:

Concatenate username and password into a string with a colon between as shown: “username:password”
Encode the resulting string in a Base64 variant
Prefix the encoded string with “Basic ”; the space after Basic is required

Add env vars

```
FILEINVITE_BASIC_USER - basic auth for hook
FILEINVITE_BASIC_PASSWORD
```

4. create a template in th dasboard and add env var

```
FILEINVITE_TEMPLATE_ID
```

5. Create a pub/sub topic if you didn't it yet in GCP and save it's name as env also add project id env

```
TOPIC_NAME
PROJECT_ID
```

[Pub/sub service](/src/services/pubsub.ts)

check it

```
projects/${config.PROJECT_ID}/topics/${topicName}
```
