import { sendEmail } from "../../utils/sendEmail.js"

const memberRegistrationAcknowegementMessage = async (data) => {

    const subject = "Member Registration"

    const textMessage = `Thank you for your registration to become member.
    We will inform/contact you for further instructions`
    const response = await sendEmail({
        to: data.to,
        subject: subject,
        text: textMessage,
        // html: htmlMessage
    })

    return response;

}

const newMemberApplicantApprovalMessageService = async (data) => {

    let textMessage = "";
    let htmlMessage = "";

    const subject = "New Member Applicant Approval";

    const link = "https://neptuneholidays.com";

    if (data.approvalStatus === "approved") {
        textMessage = `
        Thank you for your application. You are just one step away from becoming a member.
        To be a member, you need to pay the membership fee.Just click on the link below to pay the membership fee.
        ${link}`;
    } else {
        // write a professional message for rejection
        textMessage = `Thank you for your application. Your application has been rejected. Please try again.
        ${data.reason}`;
    }

    const response = await sendEmail({
        to: data.to,
        subject: subject,
        text: textMessage,
        html: htmlMessage
    })

    return response;
}

export { memberRegistrationAcknowegementMessage, newMemberApplicantApprovalMessageService }