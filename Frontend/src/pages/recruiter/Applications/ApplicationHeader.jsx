const ApplicationHeader = ({
  title = "Applications",
  subtitle = "Review and manage candidates who applied for your jobs and internships.",
}) => {
  return (
    <div className="mb-6 min-w-0">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        {subtitle}
      </p>
    </div>
  );
};

export default ApplicationHeader;
