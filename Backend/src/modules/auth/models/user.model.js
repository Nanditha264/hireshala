 import mongoose from "mongoose";
import bcrypt from "bcrypt";

import { ALL_ROLES, ROLES } from "../../../constants/roles.constant.js";
import { DEFAULT_EMAIL_PREFERENCES } from "../../email-preferences/email-preference.constants.js";


const userSchema = new mongoose.Schema(
{
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        index: true,
        trim: true,
        lowercase: true,
    },

     password: {
    type: String,
    minlength: 8,
    select: false,
    required: function () {
        return this.provider === "LOCAL";
    },
},


    role: {
        type: String,
        enum: ALL_ROLES,
        default: ROLES.STUDENT,
        index: true,
    },
    provider: {
    type: String,
    enum: ["LOCAL", "GOOGLE"],
    default: "LOCAL",
},

googleId: {
    type: String,
    default: null,
},


     isEmailVerified: {
    type: Boolean,
    default: function () {
        return this.provider === "GOOGLE";
    },
},


    isActive: {
        type: Boolean,
        default: true,
    },


    lastLogin: {
        type: Date,
        default: null,
    },

    // Optional product-email choices managed from Account Settings.
    // Security, authentication, and payment emails are not controlled here.
    emailPreferences: {
        jobsAndInternships: {
            type: Boolean,
            default: DEFAULT_EMAIL_PREFERENCES.jobsAndInternships,
        },
        applicationAndProfileUpdates: {
            type: Boolean,
            default: DEFAULT_EMAIL_PREFERENCES.applicationAndProfileUpdates,
        },
        professionalAndGuidanceContent: {
            type: Boolean,
            default: DEFAULT_EMAIL_PREFERENCES.professionalAndGuidanceContent,
        },
    },

},
{
    timestamps:true,
    versionKey:false,
});

 userSchema.pre("save", async function(){

    if(!this.isModified("password")){
        return;
    }


    this.password = await bcrypt.hash(
        this.password,
        12
    );

});

userSchema.methods.comparePassword = async function(password){

    return await bcrypt.compare(
        password,
        this.password
    );

};



const User = mongoose.model(
    "User",
    userSchema
);


export default User;
