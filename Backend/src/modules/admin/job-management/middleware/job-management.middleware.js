import {ROLES} from "../../../../constants/roles.constant.js"
export const mockMiddleware = (req, res , next)=>{
    const user = {
        role : ROLES.ADMIN,
        id : "687f0d2d9d4c5b1234567890"
    }
    req.user = user;
    next();
}