import membership from "../../models/membership.model.js";
import qs from 'qs';
import { encrypt } from "../../utils/ccavenue.js";
import { getUserByEmail } from "../../repositories/user.repository.js";
import { InitializeMemberShipService, registerMemberService } from "../../services/publicServices/memberOnBoarding.service.js";
import { Multiple_PDF_File_Upload } from "../../services/fileUploadService/PDF_File_Upload.service.js";
import AppError from "../../utils/appError.js";
import { memberRegistrationAcknowegementMessage } from "../../services/adminServices/newMemberApplicantMessage.service.js";

const initiateNewMemberApplicantPayment = async (req, res, next) => {
    try {

        const { reg_Id, entityType } = req.body;

        // amount for testing
        const AMOUNT = 100;
        console.log('req body : ', req.body);

        const membershipDetails = await membership.findOne({ memberId: reg_Id }).populate('memberId').lean()

        if (!membershipDetails || membershipDetails.approvalStatus !== 'approved') {
            return res.status(400).json({ message: 'Membership not approved' });
        }

        const orderId = `ORD_${Date.now()}`;

        // await Payment.create({
        //     membershipId: reg_Id,
        //     memberId: membership.memberId._id,
        //     orderId,
        //     amount
        // });

        console.log('membershipDetails.memberId._id : ', membershipDetails.memberId._id.toString())

        const payload = qs.stringify({
            merchant_id: process.env.MERCHANT_ID,
            order_id: orderId,
            entity_id: membershipDetails.memberId._id.toString(),
            currency: 'INR',
            amount: AMOUNT,
            redirect_url: process.env.REDIRECT_URL,
            cancel_url: process.env.CANCEL_URL,
            billing_email: membershipDetails.memberId.contact_email,
            billing_name: membershipDetails.memberId.Name
        });


        const encryptedData = encrypt(payload, process.env.WORKING_KEY);

        console.log('encryptedData : ', encryptedData);

        res.json({
            encRequest: encryptedData,
            accessCode: process.env.ACCESS_CODE,
            paymentUrl: process.env.TEST_PAYMENT_URL
        });

        // const html = `
        //     <html>
        //     <head>
        //         <title>Processing Payment...</title>
        //         <script type="text/javascript">
        //             window.onload = function() {
        //                 document.forms['paymentForm'].submit();
        //             }
        //         </script>
        //     </head>
        //     <body>
        //         <h3>Please wait while we redirect you to the payment gateway...</h3>
        //         <form name="paymentForm" method="post" action="${process.env.TEST_PAYMENT_URL}">
        //             <input type="hidden" name="encRequest" value="${encryptedData}">
        //             <input type="hidden" name="access_code" value="${process.env.ACCESS_CODE}">
        //         </form>
        //     </body>
        //     </html>
        // `;

        // res.send(html);

    } catch (error) {
        console.log('initiateNewMemberApplicantPayment error : ', error)
        next(error)
    }
}

const MemberRegistration = async (req, res, next) => {
    try {

        const data = req.body;
        const aadhar = req.files?.aadhar?.[0];
        const medical_certificate = req.files?.medical_certificate?.[0];

        if (!aadhar) {
            throw new AppError('Aadhar document is required', 400);
        }
        if (!medical_certificate) {
            throw new AppError('Medical certificate is required', 400);
        }

        // check if user already exist.
        const isUserExist = await getUserByEmail(data.contact_email)

        if (isUserExist) {
            throw new AppError('user already exist...', 400)
        }


        const uploadedDocs = await Multiple_PDF_File_Upload([aadhar, medical_certificate], 'memberDocs');

        const aadharDoc = uploadedDocs[0];  // First file is aadhar
        const medicalDoc = uploadedDocs[1]; // Second file is medical_certificate

        // Validate uploads succeeded
        if (!aadharDoc || !aadharDoc.key || !aadharDoc.url) {
            throw new AppError('Aadhar upload failed', 500);
        }
        if (!medicalDoc || !medicalDoc.key || !medicalDoc.url) {
            throw new AppError('Medical certificate upload failed', 500);
        }

        // register new user for membership
        const newRegistration = await registerMemberService({ ...data, aadhar: aadharDoc, medical_certificate: medicalDoc })

        if (!newRegistration._id) {
            throw new AppError('user registration failed...', 400)
        }

        // initialize it's membership at pending
        await InitializeMemberShipService(newRegistration._id)

        // send email Notification
        await memberRegistrationAcknowegementMessage({
            to: data.contact_email
        });

        // send acknowedgement mail
        return res.status(201).json({
            success: true,
            Registration_Id: newRegistration?._id,
            message: 'new user added successfully...'
        });

    } catch (error) {
        next(error)
    }
}

export { MemberRegistration, initiateNewMemberApplicantPayment } 