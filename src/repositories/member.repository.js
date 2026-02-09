import MemberModel from "../models/member.model.js"
import MembershipModel from '../models/membership.model.js'

const getAllMembers = async ({
  page = 1,
  limit = 10,
  membershipType,
  membershipStatus,
  approvalStatus,
  startDate,
  endDate,
} = {}) => {

  page = Number(page);
  limit = Number(limit);
  const skip = (page - 1) * limit;

  const filter = {};

  // MEMBER vs NOT-A-MEMBER
  if (membershipType === 'member') {
    filter.membershipStatus = { $in: ['active', 'in-active', 'deactivated'] };
  }

  if (membershipType === 'not-a-member') {
    filter.membershipStatus = 'not-a-member';
  }

  // Override if explicitly provided
  if (membershipStatus) {
    filter.membershipStatus = membershipStatus;
  }

  if (approvalStatus) {
    filter.approvalStatus = approvalStatus;
  }

  // Date range
  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const [members, totalRecords] = await Promise.all([
    MembershipModel.find(filter)
      .populate('memberId')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean(),

    MembershipModel.countDocuments(filter),
  ]);

  // 🔥 FLATTEN + RENAME
  const formattedMembers = members.map(doc => {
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
  });

  return {
    data: formattedMembers,
    pagination: {
      page,
      limit,
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
    },
  };
};


const getExistedMemberById = async (memberid, options = {}) => {
  const query = MemberModel.findOne({ _id: memberid, membershipStatus: { $in: ['active', 'in-active', 'deactivated'] } }).populate('membershipId');
  if (options.session) query.session(options.session);
  return query;
};

const getExistedMemberByEmail = async (email) => {
  const member = await MemberModel.findOne({ contact_email: email });
  return member;
}

const createMember = async (memberData) => {
  const member = new MemberModel(memberData);
  await member.save();
  return member;
}


const updateMember = async (memberId, updateData) => {
  const member = await MemberModel.findByIdAndUpdate(memberId, updateData, { new: true });
  return member;
}

const deleteMemberRegistrationById = async (reg_id) => {
  const registration = await MemberModel.findByIdAndDelete(reg_id)
  return registration;
}

export { getAllMembers, getExistedMemberById, getExistedMemberByEmail, createMember, updateMember, deleteMemberRegistrationById };