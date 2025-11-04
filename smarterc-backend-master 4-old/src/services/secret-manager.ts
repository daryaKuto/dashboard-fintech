import config from '../config';
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';

const client = new SecretManagerServiceClient();

async function accessSecretVersion(secretName: string) {
  const name = `projects/${config.PROJECT_ID}/secrets/${secretName}/versions/latest`;

  try {
    const [version] = await client.accessSecretVersion({
      name: name,
    });
    const payload = version!.payload!.data!.toString();
    return payload;
  } catch (error) {
    console.error('Error accessing secret:', error);
    throw error;
  }
}

async function updateSecret(secretName: string, secretValue: string) {
  try {
    const [existingSecret] = await client.getSecret({
      name: `projects/${config.PROJECT_ID}/secrets/${secretName}`,
    });

    if (existingSecret) {
      await client.updateSecret({
        secret: {
          name: existingSecret.name,
          labels: existingSecret.labels,
        },
        updateMask: {
          paths: ['labels'],
        },
      });
    } else {
      await client.createSecret({
        parent: 'projects/smarterc',
        secret: {
          name: secretName,
          labels: {
            created: new Date().toISOString(),
          },
        },
      });
    }

    await client.addSecretVersion({
      parent: `projects/smarterc/secrets/${secretName}`,
      payload: {
        data: Buffer.from(secretValue, 'utf8'),
      },
    });
  } catch (error) {
    console.error('Error updating secret:', error);
    throw error;
  }
}

export default {
  accessSecretVersion,
  updateSecret,
};
