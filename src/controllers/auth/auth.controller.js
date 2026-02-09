import { passwordChangeOTPService } from "../../services/optServices/passwordChangeOTP.service.js"

import AppError from "../../utils/appError.js"

const sendOTP = async(req,res,next) => {
    try {
        
        const email = req?.body?.email;

        if(!email){
            throw new AppError("email is required",400);
        }

        const response = await passwordChangeOTPService(email)

        res.status(200).json({
            success:true,
            message:'otp sent successfully...',
            Data:response
        })
        
    } catch (error) {
        next(error)
    }
}

export {sendOTP};