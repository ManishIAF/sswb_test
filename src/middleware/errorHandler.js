import AppError from "../utils/appError.js";

// Handle Multer errors
const handleMulterError = (error) => {
  
  let message = 'File upload error';
  
  switch (error.code) {
    case 'LIMIT_FILE_SIZE':
      message = 'File is too large. Maximum size is 5MB';
      break;
    case 'LIMIT_UNEXPECTED_FILE':
      message = `Unexpected field "${error.field}". Please check the field names in your form`;
      break;
    case 'LIMIT_FILE_COUNT':
      message = 'Too many files uploaded';
      break;
    case 'WRONG_FIELD_NAME':
      message = 'Invalid field name in form';
      break;
    default:
      message = error.message;
  }
  
  return {
    status: 'fail',
    message
  };

};

const handleDuplicateKeyError = (err) => {
  // console.log('duplicate key error : ',err)
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];

  return new AppError(
    `${field} "${value}" already exists`,
    409
  );
};


// Global error handling middleware

const errorHandler = (err, req, res, next) => {
  try {
    
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';
    
    // ===== DEVELOPMENT =====
    if (process.env.NODE_ENV === 'development') {
      console.log('error detected : ',err)
      return res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        stack: err.stack,
        error: err,
      });
    }

    // ===== PRODUCTION =====
    let error = err;
    
    // 🔴 Mongo duplicate key error
    if (err.code === 11000 || err?.cause?.code === 11000) {
      error = handleDuplicateKeyError(err.cause || err);
    }
    
    // JWT errors
    if (err.name === 'JsonWebTokenError') {
      error = new AppError('Invalid token. Please log in again.', 401);
    }
    
    if (err.name === 'TokenExpiredError') {
      error = new AppError('Your token has expired. Please log in again.', 401);
    }

    // Multer error
    if (err.name === 'MulterError') {
      return res.status(400).json(handleMulterError(err));
    }
    
    // Operational error
    if (error.isOperational) {
      return res.status(error.statusCode).json({
        status: error.status,
        statusCode:err.statusCode,
        message: error.message,
      });
    }
    
    // Unknown error
    // console.error('ERROR 💥', error);
    return res.status(500).json({
      status: 'error',
      message: 'Something went wrong',
    });

  } catch (error) {
    next(error) 
  }
};

export default errorHandler;