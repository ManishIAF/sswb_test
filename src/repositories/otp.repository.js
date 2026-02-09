import otpModel from "../models/otp.model.js";

const getCurrentOTPDetails = async(identifier) => {
    
    const otpDetails = await otpModel.findOne({
        identifier
    });

    return otpDetails;

}

const createOTPDetails = async(identifier,otp) => {
    
    const createdOTPDetails = await otpModel.create({
        identifier,
        otp,
        attempts:1,
    })
    
    return createdOTPDetails;

}

const updateOTPDetails = async({identifier,BLOCK_MINUTES}) => {
    
    const updatedData = await otpModel.updateOne(
        { identifier },
        {
            blockedUntil: new Date(Date.now() + BLOCK_MINUTES * 60000)
        }
    );

    return updatedData;

}

export {getCurrentOTPDetails,createOTPDetails,updateOTPDetails};