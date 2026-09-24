const profileData = {
  personalInformation: {
    firstName: "Piyush",
    lastName: "Yadav",
    email: "piyush401@gmail.com",
    phone: "+91 98765 4321",
    gender: "Male",
    dateOfBirth: "18-08-2001",
    city: "Bhopal",
    state: "Madhya Pradesh",
  },

  academicDetails: {
    school: {
      title: "10th Standard",
      score: "Above 60%",
    },

    diploma: {
      title: "Diploma",
      score: "Above 60%",
    },

    graduation: {
      college: "Delhi Technology University",
      location: "Delhi, India",
      degree: "B.Tech",
      branch: "CSE - Artificial Intelligence & Data Science",
      year: "2020",
    },

    postGraduation: {
      college: "Indian Institute Of Technology, Madras",
      location: "Tamil Nadu, India",
      degree: "M.Tech",
      branch: "CSE - Artificial Intelligence & Data Science",
      year: "2024",
    },

    languages: [
      { name: "English", level: "Fluent" },
      { name: "Hindi", level: "Native" },
      { name: "Japanese", level: "Basic" },
    ],
  },

  professionalSummary: [
    {
      role: "Senior ML Engineer",
      company: "Microsoft",
      duration: "Aug 2024",
      status: "Currently Working On",
      type: "Full-Time",
      current: true,
    },
    {
      role: "ML Engineer",
      company: "Google",
      duration: "2 Months",
      type: "Internship",
      current: false,
    },
  ],

  careerPreferences: {
    lookingFor: "Internship",
    preferredDomain: "Frontend Development",
    preferredCities: "Delhi, Bangalore",
    relocation: "Yes, I am open to relocate",

    workMode: "Hybrid",
    availability: "Within 1 Month",
    employmentType: "Full-Time",
    readyToRelocate: "Yes",
  },

  resume: {
    fileName: "Piyush_Yadav_Resume.pdf",
    fileUrl: "/resumes/Piyush_Yadav_Resume.pdf",
    uploadDate: "12 May 2025",
    fileSize: "1.2 MB",
    status: "Uploaded",
  },
};

export default profileData;

