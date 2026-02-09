import { userLoginService, userSignupService } from "../services/user.service.js"

import AppError from "../utils/appError.js";
import { createToken } from "../utils/createToken.js";

const UserLoginController = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            throw new AppError('please provide email and password', 400);
        }

        const user = await userLoginService(email, password);
        // console.log('user : ',user);

        const authToken = createToken({ user_id: user?._id, role: user?.role }, process.env.ACCESS_TOKEN_SECRET, '7d')

        res.cookie("SSWB", authToken, {
            httpOnly: true,
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            secure: true,
            sameSite: 'none'
        });

        res.status(200).json({
            success: true,
            data: {
                _id: user?._id,
                email: user?.email,
                role: user?.role,
                // token:aothToken
            },
        });

    } catch (error) {
        console.log('error : ', error);
        next(error)
    }
}

const UserSignupController = async (req, res, next) => {

    try {

        console.log('req.body : ', req.body);
        const { email, password } = req.body;

        if (!email || !password) {
            throw new AppError('Please provide all fields', 400);
        }

        const newUser = await userSignupService(email, password)

        res.status(201).send({
            success: true,
            message: 'user created successfully.',
            data: { user_id: newUser?._id }
        });

    } catch (error) {
        console.log('error message : ', error.message)
        next(error);
    }
}


export { UserLoginController, UserSignupController }