import { S3Client } from '@aws-sdk/client-s3';

const s3Bucket = () => {

    const s3 = new S3Client({
        region: process.env.AWS_REGION,
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
    });

    return s3;
}

export default s3Bucket;