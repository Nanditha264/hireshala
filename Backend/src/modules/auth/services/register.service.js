
//only PUBLIC_ROLE 
import { PUBLIC_ROLES } from "../../../constants/roles.constant.js";
 
 

import ApiError from "../../../utils/apiError.util.js";

import logger from "../../../config/logger.config.js";
import { createWelcomeNotification } from "../../notification/services/welcome-notification.service.js";


import {
    findUserByEmail,
    
    createUser
}
from "../repositories/auth.repository.js";



const registerService = async(userData)=>{


    const {
        firstName,
        lastName,
        email,
        password,
        role
    } = userData;



    // Role validation

    if(!PUBLIC_ROLES.includes(role)){


        throw new ApiError(
            400,
            "Invalid role. Only student, candidate, and recruiter can register."
        );

    }



    // Check existing email

    const existingEmail =
    await findUserByEmail(email);



    if(existingEmail){


        throw new ApiError(
            409,
            "Email already registered"
        );

    }





 




    // Create user

    const user = await createUser({

        firstName,
        lastName,
        email,
        
        password,
        role

    });

    await createWelcomeNotification(user, { source: "signup" });



    logger.info(
        "User registered successfully",
        {
            userId:user._id,
            role:user.role
        }
    );



    return user;


};



export default registerService;
 
