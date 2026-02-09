import Payment from "../models/payment.model.js";
import AppError from "../utils/appError.js";
import { decrypt } from "../utils/ccavenue.js";

// CCAvenue payment controller
const payment = async (req, res, next) => {
    try {

        const encryptedResponse = req.body.encResp;

        console.log('encryptedResponse : ', encryptedResponse);
        console.log('process.env.CC_WORKING_KEY : ', process.env.WORKING_KEY);

        if (!encryptedResponse) {
            throw new AppError('No response received...', 400)
        }

        const response = decrypt(encryptedResponse, process.env.WORKING_KEY);
        console.log('response : ', response);

        const payment = await Payment.findOne({ orderId: response.order_id });
        // if (!payment) throw new AppError('Payment not found...', 400)

        if (response.order_status === 'Failure') {
            res.json({
                success: false,
                message: 'Payment failed',
                data: {
                    orderId: response.order_id,
                    trackingId: response.tracking_id,
                    status: response.order_status,
                    failureMessage: response.failure_message
                }
            });
        }

        if (response.order_status === 'Aborted') {
            res.json({
                success: false,
                message: 'Payment aborted',
                data: {
                    orderId: orderId,
                    status: orderStatus
                }
            });
        }

        // Activate Membership ONLY on success
        // if (payment.status === 'success') {
        payment.entityId = response.entity_id;
        payment.status = response.order_status === 'Success' ? 'success' : 'failed';
        payment.ccavenueTrackingId = response.tracking_id;
        payment.paymentMode = response.payment_mode;
        payment.response = response;
        console.log('payment : ', payment);
        await payment.save();

        await Membership.findByIdAndUpdate(payment.entityId, {
            membershipStatus: 'active',
            membershipStartDate: new Date(),
            membershipEndDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
            lastRenewedAt: new Date()
        });

        res.json({
            success: true,
            message: 'Payment successful',
            data: {
                orderId: response.order_id,
                trackingId: response.tracking_id,
                status: response.order_status,
                failureMessage: response.failure_message
            }
        });

        //     return res.redirect('/payment-success');
        // }

        // res.redirect('/payment-failed');

    } catch (error) {
        console.log('payment error : ', error)
        next(error)
    }
}

export { payment }
