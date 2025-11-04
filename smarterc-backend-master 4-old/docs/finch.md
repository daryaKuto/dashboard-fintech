### Setup Finch

1. Go to Finch dashboard [https://dashboard.tryfinch.com/](https://dashboard.tryfinch.com/)

- configure all products and add redirect uri as for FE app origin
  ![finch.png](/docs/finch.png)

add env vars

```
FINCH_CLIENT_ID
FINCH_CLIENT_SECRET
FINCH_API_ENDPOINT
```

2. Create a pub/sub topic if you didn't it yet in GCP and save it's name as env also add project id env

```
TOPIC_NAME
PROJECT_ID
```

[Pub/sub service](/src/services/pubsub.ts)

check it

```
projects/${config.PROJECT_ID}/topics/${topicName}
```
