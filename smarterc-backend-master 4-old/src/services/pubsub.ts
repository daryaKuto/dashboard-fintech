import { PubSub } from '@google-cloud/pubsub';
import config from '../config';

const pubSubClient = new PubSub(
  process.env.NODE_ENV === 'development'
    ? {
        projectId: config.PROJECT_ID,
      }
    : {}
);

export async function publishMessage(topicName: string, data: any) {
  const dataBuffer = Buffer.from(JSON.stringify(data));

  try {
    const messageId = await pubSubClient
      .topic(`projects/${config.PROJECT_ID}/topics/${topicName}`)
      .publishMessage({ data: dataBuffer });
    console.log(`Message ${messageId} published.`);
  } catch (error) {
    console.error(
      `Received error while publishing: ${(error as Error).message}`
    );
  }
}
