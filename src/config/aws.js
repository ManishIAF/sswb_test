// export default {
//   s3: {
//     region: process.env.AWS_REGION,
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//     secretAccessKey: process.env.AWS_ACCESS_KEY,
//     publicBucket: process.env.AWS_PUBLIC_BUCKET_NAME,
//     privateBucket: process.env.AWS_PRIVATE_BUCKET_NAME,
//     // defaultAcl: 'public-read',
//     // expiration: 60 * 60 * 24 * 7 // 7 days in seconds for signed URLs
//   }
// };

// s3 bucket configuration
export default {
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
}

// import { S3Client } from "@aws-sdk/client-s3";

// const s3 = new S3Client({
//   region: process.env.AWS_REGION,
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   },
// });

// export default s3;
