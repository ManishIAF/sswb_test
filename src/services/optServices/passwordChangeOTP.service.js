import { getUserByEmail } from "../../repositories/user.repository.js";
import { getCurrentOTPDetails,createOTPDetails, updateOTPDetails } from "../../repositories/otp.repository.js";
import { generateSecureOTP } from "../../utils/optGenerator.js"

import AppError from "../../utils/appError.js";

const passwordChangeOTPService = async(recieverEmail) => {
   
    const OTP_EXPIRY_MINUTES = 5;
    const MAX_REQUESTS = 3;
    const BLOCK_MINUTES = 15;

    // console.log({recieverEmail,subject,message})
    const user = await getUserByEmail(recieverEmail);
    
    if(!user){
        throw new AppError('user not found',401);
    }

    const otpDetails = await getCurrentOTPDetails(recieverEmail);

    // 403 — User blocked
    if ( otpDetails?.blockedUntil && (otpDetails.blockedUntil > new Date()) ) {
        return res.status(403).json({
            success: false,
            message: "OTP request limit exceeded"
        });
    }

    
    // 429 — Too many OTP requests
    if (otpDetails && otpDetails.requestCount >= MAX_REQUESTS) {
        
        const updatedData = await updateOTPDetails({recieverEmail,BLOCK_MINUTES})
        
        console.log('updatedData : ',updatedData);
        
        throw new AppError("Too many OTP requests. Try again later.",429)
        
    }

    // by default it will generate 6 digit otp , pass the length  for custom range
    const otp = generateSecureOTP();

    const expiresAt = new Date(
        Date.now() + OTP_EXPIRY_MINUTES * 60000
    );

    if (otpDetails) {
        otpDetails.otp = otp;
        otpDetails.expiresAt = expiresAt;
        otpDetails.requestCount += 1;
        otpDetails.attempts = 0;
        await otpDetails.save();
    } else {
        await createOTPDetails( recieverEmail, otp, expiresAt );
    }

    console.log({
        email:recieverEmail,
        subject:'Password Recovery OTP',
        message:`This is your OTP : ${otp}`,
        otp
    })

    // send email 



    const response = {
        success:false,
        message:'otp sent successfully...',
        reciever:recieverEmail,
        otp
    } 

    return response;
}

export {passwordChangeOTPService}