import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3 from "../config/aws.js";

export const uploadToS3 = async (fileBuffer, fileName, mimeType) => {

  const params = {
    Bucket: process.env.AWS_PUBLIC_BUCKET_NAME,
    Key: `uploads/${Date.now()}-${fileName}`,
    Body: fileBuffer,
    ContentType: mimeType,
  };

  const command = new PutObjectCommand(params);
  await s3.send(command);

  return `https://${process.env.AWS_PUBLIC_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${params.Key}`;

};
