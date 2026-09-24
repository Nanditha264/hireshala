const fields = [
  "id",
  "name",
  "email",
  "mobile",
  "bookingDate",
  "scheduledTime",
  "callingDate",
  "callingTime",
  "status",
  "goals",
];

const rawData = `
01|Rohit Sharma|rohit.sharma@gmail.com|+91 9876543210|2025-07-10|10:00 AM|2025-07-15|04:30 PM|COMPLETED|I want guidance regarding my career path, improving my technical skills, and getting better internship opportunities.
02|Priya Verma|priya.verma@gmail.com|+91 9876543211|2025-07-11|11:00 AM|-|-|PENDING|I need help deciding between software development and data science as my long-term career path.
03|Aman Gupta|aman.gupta@gmail.com|+91 9876543212|2025-07-12|12:00 PM|-|-|ON HOLD|Looking for guidance on projects, resume building, interview preparation, and placement opportunities.
04|Sneha Patel|sneha.patel@gmail.com|+91 9876543213|2025-07-13|01:00 PM|2025-07-18|11:30 AM|COMPLETED|I want to understand which technologies I should learn to become a full-stack developer.
05|Arjun Mehta|arjun.mehta@gmail.com|+91 9876543214|2025-07-14|02:00 PM|-|-|PENDING|Need career guidance for getting my first software engineering internship and improving my coding skills.
06|Neha Singh|neha.singh@gmail.com|+91 9876543215|2025-07-15|03:00 PM|2025-07-20|06:00 PM|COMPLETED|I would like guidance about higher studies, career options, and preparing for technical interviews.
07|Vikram Yadav|vikram.yadav@gmail.com|+91 9876543216|2025-07-16|10:30 AM|-|-|ON HOLD|Looking for advice about DevOps, cloud technologies, certifications, and career opportunities.
08|Anjali Sharma|anjali.sharma@gmail.com|+91 9876543217|2025-07-17|11:30 AM|-|-|PENDING|I want help building a strong portfolio and understanding what companies expect from fresh graduates.
09|Karan Malhotra|karan.malhotra@gmail.com|+91 9876543218|2025-07-18|12:30 PM|2025-07-25|02:15 PM|COMPLETED|Need guidance on machine learning projects, Python, data structures, and preparing for interviews.
10|Pooja Jain|pooja.jain@gmail.com|+91 9876543219|2025-07-19|01:30 PM|-|-|PENDING|I am looking for guidance regarding career options after graduation and how to find suitable jobs.
11|Aditya Tiwari|aditya.tiwari@gmail.com|+91 9876543220|2025-07-20|02:30 PM|2025-07-26|10:00 AM|COMPLETED|I want help with system design, backend development, databases, and preparing for product-based companies.
12|Riya Kapoor|riya.kapoor@gmail.com|+91 9876543221|2025-07-21|03:30 PM|-|-|ON HOLD|Need career guidance and advice on whether I should focus on frontend development or UX design.
13|Mohit Sharma|mohit.sharma@gmail.com|+91 9876543222|2025-07-22|10:00 AM|-|-|PENDING|I need help understanding the roadmap for becoming a software engineer and preparing for placements.
14|Simran Kaur|simran.kaur@gmail.com|+91 9876543223|2025-07-23|11:00 AM|2025-07-28|03:45 PM|COMPLETED|Looking for guidance about internships, open source contributions, GitHub, and improving my resume.
15|Rahul Joshi|rahul.joshi@gmail.com|+91 9876543224|2025-07-24|12:00 PM|-|-|PENDING|I want advice on selecting a specialization and building projects that can help me get hired.
16|Kavya Rao|kavya.rao@gmail.com|+91 9876543225|2025-07-25|01:00 PM|-|-|ON HOLD|Need guidance on career growth, technical skills, communication skills, and interview preparation.
17|Yash Thakur|yash.thakur@gmail.com|+91 9876543226|2025-07-26|02:00 PM|2025-07-30|01:15 PM|COMPLETED|I want to transition into cybersecurity and need a clear roadmap for learning security fundamentals.
18|Megha Agrawal|megha.agrawal@gmail.com|+91 9876543227|2025-07-27|03:00 PM|-|-|PENDING|Looking for guidance on preparing for campus placements and improving my DSA problem-solving skills.
19|Varun Saxena|varun.saxena@gmail.com|+91 9876543228|2025-07-28|10:30 AM|2025-08-01|05:30 PM|COMPLETED|Need advice on cloud engineering, AWS, DevOps, Docker, Kubernetes, and career opportunities.
20|Nisha Agarwal|nisha.agarwal@gmail.com|+91 9876543229|2025-07-29|11:30 AM|-|-|ON HOLD|I am looking for guidance regarding my career, skills, projects, internships, and future opportunities.
`.trim();

export const sessions = rawData.split("\n").map((line) => {
  const values = line.split("|");

  return Object.fromEntries(
    fields.map((field, index) => [field, values[index]])
  );
});