import jwt from "jsonwebtoken";

import AppError from "../utils/appError.js";

export const isAuthentic = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization || req.headers.Authorization;
        let token;

        if (authHeader && authHeader.startsWith("SSWB ")) {
            token = authHeader.split(" ")[1];
        } else if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
        }

        if (!token) throw new AppError("Unauthorized access", 401);


        /* also try to check is the user is still exist or not(check in the DB)  */

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        console.log('error : ', error)
        next(error);
    }
};
