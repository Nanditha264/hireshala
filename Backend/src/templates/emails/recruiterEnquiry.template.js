export const recruiterEnquiryTemplate = ({
  recruiterFullName,
  designation,
  companyName,
  contactNumber,
  officialEmail,
}) => ({
  subject: "New Recruiter Enquiry - Managed Hiring",

  html: `
    <div style="font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6;">

      <h2 style="margin-bottom: 12px;">
        New Recruiter Enquiry
      </h2>

      <p>
        A recruiter has submitted a new Managed Hiring enquiry.
      </p>

      <table style="border-collapse: collapse;">

        <tr>
          <td><strong>Recruiter Name</strong></td>
          <td style="padding-left:10px;">${recruiterFullName}</td>
        </tr>

        <tr>
          <td><strong>Designation</strong></td>
          <td style="padding-left:10px;">${designation}</td>
        </tr>

        <tr>
          <td><strong>Company Name</strong></td>
          <td style="padding-left:10px;">${companyName}</td>
        </tr>

        <tr>
          <td><strong>Contact Number</strong></td>
          <td style="padding-left:10px;">${contactNumber}</td>
        </tr>

        <tr>
          <td><strong>Official Email</strong></td>
          <td style="padding-left:10px;">${officialEmail}</td>
        </tr>

      </table>

      <br/>

      <p>
        Regards,<br/>
        HireShala Team
      </p>

    </div>
  `,

  text: `
New Recruiter Enquiry

Recruiter Name : ${recruiterFullName}

Designation : ${designation}

Company Name : ${companyName}

Contact Number : ${contactNumber}

Official Email : ${officialEmail}
`,
});

export default recruiterEnquiryTemplate;