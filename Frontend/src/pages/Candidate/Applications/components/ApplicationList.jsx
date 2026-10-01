//  components/ApplicationList.jsx

import ApplicationCard from "./ApplicationCard";
const ApplicationList = ({
  applications = [],
}) => {
  return (
    <div className="flex w-full flex-col gap-4">
      {applications.map((application, index) => (
        <ApplicationCard
          key={`${application.id}-${index}`}
          application={application}
          isFirstCard={index === 0}
        /> ))}
    </div> );};
export default ApplicationList;