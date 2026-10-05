export const welcomeTemplate = (name = "there") => ({
  subject: "Welcome to HireShala",
  html: `
    <div style="font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6;">
      <h2 style="margin-bottom: 12px;">Welcome, ${name}</h2>
      <p>Your HireShala account is ready. You can now continue exploring opportunities and managing your profile.</p>
    </div>
  `,
  text: `Welcome, ${name}. Your HireShala account is ready.`,
});

export default welcomeTemplate;
