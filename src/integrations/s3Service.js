import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import awsConfig from '../config/aws.js';
import crypto from 'crypto';
import path from 'path';
// import logger from '../utils/logger.js';

// Initialize S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

/**
 * Generate a unique filename for S3 uploads
 * @param {string} originalName - Original filename
 * @return {string} - Unique filename with timestamp and random string
 */

const generateUniqueFileName = (originalName) => {
  const timestamp = Date.now();
  const randomString = crypto.randomBytes(8).toString('hex');
  const extension = path.extname(originalName);
  return `${timestamp}-${randomString}${extension}`;
};

/**
 * Upload a file to S3
 * @param {Buffer} fileBuffer - File data as buffer
 * @param {string} fileName - Original file name
 * @param {string} mimeType - File MIME type
 * @param {string} filePath - Custom file path
 * @param {boolean} isPublic - Whether the file should be public or private
 * @return {Promise<Object>} - Object containing the file URL and key
 */
export const uploadFile = async (fileBuffer, fileName, mimeType, filePath = '', isPublic = true) => {
  try {
    
    // Generate a unique file name to avoid overwriting
    const uniqueFileName = filePath + '/' + generateUniqueFileName(fileName);

    // Choose bucket based on public/private setting
    const bucketName = isPublic
      ? awsConfig.s3.publicBucket
      : awsConfig.s3.privateBucket;

    // Set parameters
    const params = {
      Bucket: bucketName,
      Key: uniqueFileName,
      Body: fileBuffer,
      ContentType: mimeType
      // ACL: isPublic ? 'public-read' : 'private'
    };

    // Upload to S3
    const command = new PutObjectCommand(params);
    await s3Client.send(command);

    // Return file information
    return {
      key: uniqueFileName,
      url: isPublic
        ? `https://${bucketName}.s3.${awsConfig.s3.region}.amazonaws.com/${uniqueFileName}`
        : null,
      bucket: bucketName
    };
    //  return {
    //   key: uniqueFileName,
    //   url: isPublic
    //     ? `https://dczwpoyfsj5uq.cloudfront.net/${uniqueFileName}`
    //     : null,
    //   bucket: bucketName
    // };
  } catch (error) {
    // logger.error('Error uploading file to S3:', error);
    throw new Error(`Failed to upload file: ${error.message}`);
  }
};

/**
 * Generate a signed URL for a private file
 * @param {string} key - S3 object key
 * @param {string} bucketName - S3 bucket name
 * @param {number} expiresIn - URL expiration time in seconds
 * @return {Promise<string>} - Signed URL
 */
export const getSignedFileUrl = async (key, bucketName = awsConfig.s3.privateBucket, expiresIn = awsConfig.s3.expiration) => {
  try {
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: key
    });

    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn });
    return signedUrl;
  } catch (error) {
    // logger.error('Error generating signed URL:', error);
    throw new Error(`Failed to generate signed URL: ${error.message}`);
  }
};

/**
 * Delete a file from S3
 * @param {string} key - S3 object key
 * @param {string} bucketName - S3 bucket name
 * @return {Promise<boolean>} - Success status
 */
export const deleteFile = async (key, bucketName) => {
  try {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key
    });

    await s3Client.send(command);
    return true;
  } catch (error) {
    // logger.error('Error deleting file from S3:', error);
    throw new Error(`Failed to delete file: ${error.message}`);
  }
};

export default {
  uploadFile,
  getSignedFileUrl,
  deleteFile
}; 