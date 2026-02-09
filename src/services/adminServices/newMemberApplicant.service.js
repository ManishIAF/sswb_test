import {
  deleteMembershipById,
  getNewApplicantMembershipDetails,
  getNewApplicantRegistrationDetailsById,
  initializeMembership,
  updateMembershipApprovalStatus
} from "../../repositories/membership.repository.js";
import {
  deleteMemberRegistrationById,
  getExistedMemberById
} from "../../repositories/member.repository.js";
import AppError from "../../utils/appError.js";
import { newMemberApplicantApprovalMessageService } from "./newMemberApplicantMessage.service.js";


const getNewApplicantDetailsByIdService = async (reg_id) => {
  const member = await getNewApplicantRegistrationDetailsById(reg_id);
  return member;
}

/**
 * Approve or reject a new member application
 * @param {Object} DataToUpdate - Contains reg_id, approvalStatus, and optional reason
 * @returns {Object} - Result of approval/rejection
 */
const newMemberApplicantApprovalService = async (DataToUpdate) => {
  const { reg_id, approvalStatus, reason } = DataToUpdate;

  // Validate approval status
  if (!['approved', 'rejected'].includes(approvalStatus)) {
    throw new AppError('Invalid approval status. Must be "approved" or "rejected"', 400);
  }

  // Get or create membership details
  let memberMembershipDetails = await getNewApplicantMembershipDetails(reg_id);

  // Check if already approved
  if (memberMembershipDetails?.approvalStatus === 'approved') {
    throw new AppError('Applicant application already approved', 400);
  }

  // Initialize membership if it doesn't exist
  if (!memberMembershipDetails?._id) {
    const registrationDetails = await getExistedMemberById(reg_id);

    if (!registrationDetails) {
      throw new AppError('Applicant registration not found', 404);
    }

    await initializeMembership(reg_id);
    // Fetch the newly created membership details
    memberMembershipDetails = await getNewApplicantMembershipDetails(reg_id);
  }

  const memberEmail = memberMembershipDetails.memberId.contact_email;

  // Handle rejection
  if (approvalStatus === 'rejected') {
    if (!reason) {
      throw new AppError('Rejection reason is required', 400);
    }

    // Delete in parallel for better performance
    await Promise.all([
      deleteMemberRegistrationById(reg_id),
      deleteMembershipById(reg_id),
      newMemberApplicantApprovalMessageService({
        to: memberEmail,
        approvalStatus,
        reason,
      })
    ]);

    return {
      success: true,
      message: 'Application rejected successfully',
      email: memberEmail
    };
  }

  // Handle approval
  const [updatedApprovalStatus] = await Promise.all([
    updateMembershipApprovalStatus({ member_reg_id: reg_id, approvalStatus }),
    newMemberApplicantApprovalMessageService({
      to: memberEmail,
      approvalStatus,
    })
  ]);

  return {
    success: true,
    approvalStatus: updatedApprovalStatus.approvalStatus,
    membershipStatus: memberMembershipDetails.membershipStatus,
    email: memberEmail
  };
};

export { getNewApplicantDetailsByIdService, newMemberApplicantApprovalService };