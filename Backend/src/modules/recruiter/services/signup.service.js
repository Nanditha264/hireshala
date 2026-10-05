 import User from "../../auth/models/user.model.js";

import {
    createRecruiter
} from "../repositories/recruiter.repository.js";

import ApiError from "../../../utils/apiError.util.js";
import { createWelcomeNotification } from "../../notification/services/welcome-notification.service.js";


export const registerRecruiter = async(data)=>{


    const {
        firstName,
        lastName,
        companyName,
        email,
        password
    } = data;



    // Check existing email
    const existingUser = await User.findOne({
        email
    });


    if(existingUser){

        throw new ApiError(
            409,
            "Email already exists"
        );

    }



    // Create User
    // const createdUser = await User.create({

    //     email,

    //     password,

    //     role:"recruiter"

    // });

    console.log("Data Received:", data);
    const createdUser = await User.create({
    email,
    password,
    role: "recruiter",
    isEmailVerified: true
});



    // Create Recruiter Profile
 const recruiter = await createRecruiter({

        userId: createdUser._id,

        firstName,

        lastName,

        companyName

 });
 await createWelcomeNotification(createdUser, { source: "recruiter-signup" });
 console.log("Recruiter Created:", recruiter);


    return {

        user: {

            id: createdUser._id,

            email: createdUser.email,

            role: createdUser.role,

            isEmailVerified: createdUser.isEmailVerified,

            isActive: createdUser.isActive

        },

        recruiter

    };

};
