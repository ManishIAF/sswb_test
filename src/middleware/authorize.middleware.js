export const isAuthorize = (...allowedRoles) => {

    return (req, res, next) => {

        if (!req.user || !req.user.role) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        const userRoles = req.user.role; // array
        const hasPermission = userRoles.some(role =>
            allowedRoles.includes(role)
        );

        if (!hasPermission) {
            return res.status(403).json({
                success: false,
                message: "Access denied: unauthorise user"
            });
        }

        next();

    };
};
