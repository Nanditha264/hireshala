import AdminStatCard from "../../../components/admin/common/AdminStatCard";

export default function StatCard(props) {
  return <AdminStatCard {...props} valueColor={props.iconColor} />;
}