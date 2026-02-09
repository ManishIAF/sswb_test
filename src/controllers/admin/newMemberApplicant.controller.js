import { getAllMemberService as getNewApplicantService } from "../../services/adminServices/member.service.js";
import { getNewApplicantDetailsByIdService, newMemberApplicantApprovalService } from "../../services/adminServices/newMemberApplicant.service.js";

import AppError from "../../utils/appError.js";

const getAllNewMemberApplicant = async (req, res, next) => {
    try {

        const { page, limit, approvalStatus } = req.query;


        const membershipType = 'not-a-member'

        const members = await getNewApplicantService({ page, limit, membershipType, approvalStatus })

        return res.status(200).json({
            success: true,
            Data: members || []
        });

    } catch (error) {
        next(error)
    }
}

const newMemberApplicantById = async (req, res, next) => {
    try {

        const { reg_id } = req.params
        const member = await getNewApplicantDetailsByIdService(reg_id)

        res.status(200).json({
            success: true,
            data: member,
        });

    } catch (error) {
        next(error)
    }
}

const updateNewMemberApprovalStatus = async (req, res, next) => {
    try {

        const { reg_id } = req.params
        const { approvalStatus, reason } = req.body;

        if (!reg_id || !approvalStatus) {
            throw new AppError('require fields approvalStatus and reg_id');
        }

        await newMemberApplicantApprovalService({ reg_id, approvalStatus, reason });

        return res.status(200).json({
            success: true,
            message: `approval ${approvalStatus} successfully...`
        });

    } catch (error) {
        next(error)
    }
}

export { getAllNewMemberApplicant, newMemberApplicantById, updateNewMemberApprovalStatus }