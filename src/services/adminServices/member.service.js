import { getAllMembers, getExistedMemberById } from "../../repositories/member.repository.js"


const getAllMemberService = async ({ page, limit, membershipType, membershipStatus, approvalStatus, startDate, endDate }) => {

    const start = startDate ? new Date(startDate) : new Date('1970-01-01');
    const end = endDate ? new Date(endDate) : new Date();

    end.setHours(23, 59, 59, 999);

    const members = await getAllMembers({ page, limit, membershipType, membershipStatus, approvalStatus, startDate: start, endDate: end });

    return members;

}

const getMemberByIdService = async (memberid) => {
    const member = await getExistedMemberById(memberid);
    // console.log('member : ', member)
    return member;
}


export { getAllMemberService, getMemberByIdService }