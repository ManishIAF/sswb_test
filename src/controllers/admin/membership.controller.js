// import { membershipApprovalService } from "../../services/adminServices/membership.service.js";
// import AppError from "../../utils/appError.js";

// const updateApprovalStatus = async(req,res,next) => {
//     try {
        
//         const {reg_id} = req.query

//         const {approvalStatus} = req.body;

//         if(!reg_id || !approvalStatus){
//             throw new AppError('require fields approvalStatus and member_reg_id')
//         }

//         const approvalStatusDetails = await membershipApprovalService({reg_id,approvalStatus});

//         console.log('approvalStatusDetails : ',approvalStatusDetails)

//         return res.status(200).json({
//             success:true,
//             message:'approval updated successfully...'
//         });

//     } catch (error) {
//         next(error)
//     }
// }

// export {updateApprovalStatus};