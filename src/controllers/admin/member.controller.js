import { getAllMemberService, getMemberByIdService } from "../../services/adminServices/member.service.js";
import AppError from "../../utils/appError.js";

const getAllMembers = async (req, res, next) => {
    try {

        const { page, limit, membershipStatus, startDate, endDate } = req.query;

        const approvalStatus = 'approved';
        const membershipType = 'member';

        const members = await getAllMemberService({ page, limit, membershipType, membershipStatus, approvalStatus, startDate, endDate })

        return res.status(200).json({
            success: true,
            Data: members || []
        })

    } catch (error) {
        next(error)
    }
}

const getMemberByID = async (req, res, next) => {
    try {

        const { memberid } = req.params;
        console.log('memberid : ', memberid)

        if (!memberid) {
            throw new AppError('member id is required', 400);
        }

        const member = await getMemberByIdService(memberid)

        if (!member) {
            throw new AppError('member not found', 404);
        }

        return res.status(200).json({
            success: true,
            data: member
        })
    } catch (error) {
        next(error)
    }
}


const updateMemberById = async (req, res, next) => {
    try {

        return res.status(200).json({
            success: true,
            message: 'member updated successfully...'
        });

    } catch (error) {
        next(error);
    }
}



export { getAllMembers, getMemberByID, updateMemberById };