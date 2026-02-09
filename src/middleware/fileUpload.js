import multer from 'multer';
import AppError from '../utils/appError.js';

// Set up in-memory storage for multer
const storage = multer.memoryStorage();

// Create multer middleware with restrictions
const createUpload = (allowedTypes) => multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError(`Invalid file type. Only ${allowedTypes.join(', ')} are allowed.`, 400), false);
    }
  }
});

// Define allowed mime types for images
const imageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif'];
const pdfTypes = ['application/pdf'];

// Create separate upload instances
const imageUpload = createUpload(imageTypes);

const pdfUpload = createUpload(pdfTypes)

// Error handling wrapper
const handleUpload = (upload) => (req, res, next) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(new AppError('File size too large. Maximum size is 5MB', 400));
      }
      return next(new AppError(err.message, 400));
    } else if (err) {
      return next(err);
    }
    next();
  });
};

// Middleware for single image upload
export const uploadSingleImage = (fieldName) => handleUpload(imageUpload.single(fieldName));

// Middleware for multiple image uploads
export const uploadMultipleFiles = (fieldName, maxCount = 5) => handleUpload(imageUpload.array(fieldName, maxCount));

// Middleware for multiple fields with images
export const uploadMultipleImages = (fields) => handleUpload(imageUpload.fields(fields));

/* ================= PDF MIDDLEWARES ================= */

// Single PDF
export const uploadSinglePDF = (fieldName) =>
  handleUpload(pdfUpload.single(fieldName));

// Multiple PDFs from ONE field
export const uploadMultiplePDFs = (fieldName, maxCount = 5) =>
  handleUpload(pdfUpload.array(fieldName, maxCount));

// PDFs from MULTIPLE fields
export const uploadMultiplePDFFields = (fields) =>
  handleUpload(pdfUpload.fields(fields));

export default {
  uploadSingleImage,
  uploadMultipleFiles,
  uploadMultipleImages,
}; 