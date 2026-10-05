import logger from "../../../config/logger.config.js";
import transporter, { mailFrom } from "../../../config/mailer.config.js";
import env from "../../../config/env.config.js";

import { createRecruiterEnquiry } from "../repositories/recruiterEnquiry.repository.js";
import recruiterEnquiryTemplate from "../../../templates/emails/recruiterEnquiry.template.js";

/* -------------------------------------------------------------------------- */
/*                     Create Recruiter Enquiry                               */
/* -------------------------------------------------------------------------- */

export const createRecruiterEnquiryService = async (
  enquiryData,
  recruiterId,
) => {
  try {
    const enquiry = await createRecruiterEnquiry({
      recruiterId,
      ...enquiryData,
    });

    if (env.ADMIN_EMAIL) {
      try {
        const email = recruiterEnquiryTemplate(enquiry);

        await transporter.sendMail({
          from: mailFrom,
          to: env.ADMIN_EMAIL,
          ...email,
        });
      } catch (error) {
        logger.error("Failed to send recruiter enquiry email", {
          message: error.message,
        });
      }
    } else {
      logger.warn("ADMIN_EMAIL is not configured.");
    }

    return enquiry;
  } catch (error) {
    logger.error("Failed to create recruiter enquiry", {
      message: error.message,
    });

    throw error;
  }
};