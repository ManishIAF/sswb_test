import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import s3Bucket from "../../integrations/AWS_Integration/s3.integration.js";

export const deleteSingleFileFromS3 = async (key) => {
    try {
        const s3 = s3Bucket();

        const params = {
            Bucket: process.env.AWS_PUBLIC_BUCKET_NAME,
            Key: key, // e.g. uploads/1706790000-file.pdf
        };

        const command = new DeleteObjectCommand(params);
        await s3.send(command);

        return { success: true, key };
    } catch (error) {
        throw error;
    }
};

export const deleteMultipleFilesFromS3 = async (keys = []) => {
    try {
        if (!Array.isArray(keys) || keys.length === 0) {
            throw new Error("No S3 keys provided for deletion");
        }

        const s3 = s3Bucket();

        const params = {
            Bucket: process.env.AWS_PUBLIC_BUCKET_NAME,
            Delete: {
                Objects: keys.map((key) => ({ Key: key })),
                Quiet: false,
            },
        };

        const command = new DeleteObjectsCommand(params);
        const response = await s3.send(command);

        return {
            deleted: response.Deleted || [],
            errors: response.Errors || [],
        };
    } catch (error) {
        throw error;
    }
};