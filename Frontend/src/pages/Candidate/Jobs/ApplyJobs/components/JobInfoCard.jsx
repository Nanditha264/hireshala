import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import SharedJobInfoCard from "../../../components/ApplyShared/JobInfoCard";
import jobData from "../jobData";

const JobInfoCard = () => {
  const metrics = [
    { icon: Calendar, label: "EXPERIENCE", value: jobData.experience },
    { icon: MapPin, label: "LOCATION", value: jobData.location },
    { icon: Banknote, label: "PACKAGE", value: jobData.salary },
    { icon: Building2, label: "OPENINGS", value: jobData.openings },
  ];

  return <SharedJobInfoCard data={jobData} metrics={metrics} />;
};

export default JobInfoCard;