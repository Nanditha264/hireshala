const notifications = [
  {
    id: 1,
    title: "New Opportunity Match",
    description:
      "A new internship matching profile has been posted. Explore and apply now.",
    time: "2m",
    type: "opportunity",
    unread: true,
  },
  {
    id: 2,
    title: "New Job Match",
    description:
      "We found a new job opportunity that aligns with your profile and interests.",
    time: "1h",
    type: "job",
    unread: true,
  },
  {
    id: 3,
    title: "Congratulations!",
    description:
      "You have received an offer for Web Dev at Google. Review the details in your Applications section.",
    time: "3h",
    type: "offer",
    unread: false,
  },
  {
    id: 4,
    title: "Recruiter Viewed Your Profile",
    description:
      "A recruiter from Amazon recently viewed your profile.",
    time: "5h",
    type: "profile",
    unread: true,
  },
  {
    id: 5,
    title: "Password Updated",
    description:
      "Your account password was changed successfully.",
    time: "8h",
    type: "security",
    unread: false,
  },
  {
    id: 6,
    title: "Additional Information Requested",
    description:
      "A recruiter has requested additional details regarding your application.",
    time: "1d",
    type: "document",
    unread: false,
  },
  {
    id: 7,
    title: "Profile Viewed",
    description:
      "A company has viewed your profile and explored your qualifications.",
    time: "2d",
    type: "profile",
    unread: true,
  },
];

export default notifications;