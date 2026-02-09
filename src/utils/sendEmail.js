import nodemailer from 'nodemailer';

// Initialize transporter based on environment
const createTransporter = () => {

    // Check if we have email configuration
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        return nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD
            },
            tls: {
                rejectUnauthorized: false // Ignore cert issues in development
            }
        });
    }
};


const sendEmail = async (options) => {
    try {
        const mailOptions = {
            from: process.env.SMTP_FROM,
            to: options.to,
            subject: options.subject,
            text: options.text,
            html: options.html
        };

        console.log(`Sending email to ${options.to} with subject: ${options.subject}`);

        try {
            // Try to send via SMTP
            const transporter = await createTransporter();

            const info = await transporter.sendMail(mailOptions);

            console.log('Email sent successfully');

            return info;
        } catch (smtpError) {

            console.error('Error sending email via SMTP:', smtpError);
            throw smtpError;

        }
    } catch (error) {
        console.error('Error in email sending process:', error);
        // Don't throw the error - return a failure object instead
        return {
            error: true,
            message: error.message,
            details: error
        };
    }
};

export { sendEmail };
