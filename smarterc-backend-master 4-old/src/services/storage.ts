import { Storage } from '@google-cloud/storage';
import config from '../config';
import stream from 'stream';

const storage = new Storage(
  process.env.NODE_ENV === 'development'
    ? {
        projectId: config.PROJECT_ID,
      }
    : {}
);

const saveFile = async (
  filename: string,
  contents: string,
  metadata: { [key: string]: string },
  bucketName = config.BUCKET_NAME
) => {
  const myBucket = storage.bucket(bucketName);
  const file = myBucket.file(filename);

  const passthroughStream = new stream.PassThrough();
  passthroughStream.end(contents); // Write contents to the stream

  await new Promise<void>((resolve, reject) => {
    passthroughStream
      .pipe(file.createWriteStream())
      .on('finish', async () => {
        try {
          await file.setMetadata({ metadata });
          resolve();
        } catch (err) {
          console.error('Error setting metadata: ', err);
          reject(err);
        }
      })
      .on('error', (err) => {
        console.error('Error: ', err);
        reject(err);
      });
  });
};

export const getObjectUrl = async (
  objectName: string,
  bucketName = config.BUCKET_NAME
) => {
  const expiration = new Date();
  expiration.setHours(expiration.getHours() + 1);

  return storage.bucket(bucketName).file(objectName).getSignedUrl({
    version: 'v2',
    action: 'read',
    expires: expiration,
  });
};

export default { saveFile, getObjectUrl };
