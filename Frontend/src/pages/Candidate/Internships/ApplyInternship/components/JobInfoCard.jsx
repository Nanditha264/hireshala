import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import SharedJobInfoCard from "../../../components/ApplyShared/JobInfoCard";
import internshipData from "../internshipData";

const JobInfoCard = () => {
  const metrics = [
    { icon: Calendar, label: "DURATION", value: internshipData.duration || "2 Months" },
    { icon: MapPin, label: "LOCATION", value: internshipData.location },
    { icon: Banknote, label: "STIPEND", value: internshipData.salary },
    { icon: Building2, label: "OPENINGS", value: internshipData.openings || "21" },
  ];

  return <SharedJobInfoCard data={internshipData} metrics={metrics} />;
};

export default JobInfoCard;