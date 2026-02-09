import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3Bucket from "../../integrations/AWS_Integration/s3.integration.js";

// sinngle image upload
const Single_Image_Upload = async (file, folderName = 'Images') => {
    try {
        const s3 = s3Bucket();
        const params = {
            Bucket: process.env.AWS_PUBLIC_BUCKET_NAME,
            Key: `${folderName}/${crypto.randomUUID()}-${file.originalname}`,
            Body: file.buffer,
            ContentType: file.mimetype,
        };
        const command = new PutObjectCommand(params);
        await s3.send(command);
        return {
            key: params.Key,
            url: `https://${process.env.AWS_PUBLIC_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${params.Key}`,
        }
    } catch (error) {
        throw error;
    }
}

// multiple image upload
const Multiple_Image_Upload = async (files = [], folderName = 'Images') => {
    try {

        if (!Array.isArray(files) || files.length === 0) {
            throw new Error("No files provided for upload");
        }

        const s3 = s3Bucket();

        const uploadPromises = files.map((file) => {
            const key = `${folderName}/${crypto.randomUUID()}-${file.originalname}`;

            const params = {
                Bucket: process.env.AWS_PUBLIC_BUCKET_NAME,
                Key: key,
                Body: file.buffer,
                ContentType: file.mimetype,
            };

            return s3.send(new PutObjectCommand(params)).then(() => ({
                key,
                url: `https://${process.env.AWS_PUBLIC_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`,
            }));
        });

        return await Promise.all(uploadPromises);
    } catch (error) {
        throw error;
    }
};

export { Single_Image_Upload, Multiple_Image_Upload };