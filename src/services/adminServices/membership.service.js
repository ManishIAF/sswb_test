// import { getMembershipDetailsById, initializeMembership, updateMembershipApprovalStatus } from "../../repositories/membership.repository.js";
// import { getExistedMemberById } from "../../repositories/member.repository.js";

// import AppError from "../../utils/appError.js";

// // approve or reject member
// const membershipApprovalService = async(DataToUpdate) => {

//     const {reg_id,approvalStatus} = DataToUpdate;

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     // check if membership initialized and approvalStatus is pending
//     const memberMembershipDetails = await getMembershipDetailsById(reg_id,{ session });
    
//     // check if member approvalStatus is already approved
//     if(memberMembershipDetails && memberMembershipDetails.approvalStatus === 'approved'){
//         throw new AppError('member application have already been approved',400)
//     }
    
//     // this is future planing part (if approvalStatus is rejected we have to delete the document) in that case we don't have to check for rejection
//     if(memberMembershipDetails && memberMembershipDetails.approvalStatus === 'rejected'){
//         throw new AppError('member  application have already been rejected',400)
//     }

//     if(!memberMembershipDetails){
        
//         // check if registration exist or not
//         const registrationDetails = await getExistedMemberById(reg_id,{ session });

//         if(!registrationDetails){
//             throw new AppError('Member registration not found', 404);
//         }

//         if(registrationDetails){
//             await initializeMembership(member_reg_id,{ session });
//         }

//     }

//     const updatedApprovalStatus = await updateMembershipApprovalStatus({member_reg_id,approvalStatus},{ session });

//     await session.commitTransaction();
//     session.endSession();

//     return updatedApprovalStatus;

// }

// export {membershipApprovalService};