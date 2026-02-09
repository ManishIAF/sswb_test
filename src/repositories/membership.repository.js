import MembershipModel from "../models/membership.model.js"

const initializeMembership = async (member_reg_id, options = {}) => {

  const membership = new MembershipModel({
    memberId: member_reg_id,
    approvalStatus: 'pending',
    membershipStatus: 'not-a-member'
  });

  await membership.save({ session: options.session });

  return membership;

};

const getNewApplicantMembershipDetails = async (member_id, options = {}) => {

  const memberMembershipDetails = await MembershipModel
    .findOne({ memberId: member_id })
    .populate('memberId', 'contact_email') // Only select needed field
    .session(options.session)
    .lean();

  return memberMembershipDetails;

}

const getNewApplicantRegistrationDetailsById = async (member_id, options = {}) => {
  const doc = await MembershipModel
    .findOne({ memberId: member_id })
    .populate('memberId')
    .session(options.session)
    .lean();

  if (!doc) return null;

  const {
    _id: membership_id,
    memberId,
    __v,
    ...membershipRest
  } = doc;

  const {
    _id: registration_id,
    __v: memberV,
    ...memberRest
  } = memberId || {};

  return {
    membership_id,
    registration_id,
    ...memberRest,
    ...membershipRest,
  };
};


const getMembershipDetailsById = async (member_id, options = {}) => {

  // const membershipDetails = await MembershipModel.findOne({
  //   memberId: member_id
  // }, null, { session: options.session });
  const { session } = options;

  const membershipDetails = MembershipModel.findOne(
    { memberId: member_id },
    null,
    { session }
  );

  return await membershipDetails;

}


const updateMembershipApprovalStatus = async ({ member_reg_id, approvalStatus }, options = {}) => {

  const updatedApprovalStatus = await MembershipModel.findOneAndUpdate(
    { memberId: member_reg_id },
    { approvalStatus },
    {
      new: true,
      session: options.session,
      projection: { approvalStatus: 1, memberId: 1 }
    }
  );

  return updatedApprovalStatus;

};

const updateMembershipById = async (dataToUpdate, options = {}) => {

  const { member_id, membershipStatus, membershipStartDate, membershipEndDate, paymentMode } = dataToUpdate;

  const updatedMembership = await MembershipModel.updateOne({ memberId: member_id }, {
    membershipStatus,
    membershipStartDate,
    membershipEndDate,
    paymentMode,
    lastRenewedAt
  }, { session: options.session })

  return updatedMembership;
}

const deleteMembershipById = async (member_id, options = {}) => {

  const deletedMembership = await MembershipModel.deleteOne({ memberId: member_id }, { session: options.session });

  return deletedMembership;
}

export {
  initializeMembership,
  getNewApplicantMembershipDetails,
  getNewApplicantRegistrationDetailsById,
  getMembershipDetailsById,
  updateMembershipApprovalStatus,
  updateMembershipById,
  deleteMembershipById
}