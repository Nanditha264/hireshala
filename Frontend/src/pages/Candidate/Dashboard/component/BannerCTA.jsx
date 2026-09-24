import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Reusable Banner CTA Button
 */
const BannerCTA = ({
  to,
  label,
  className = "",
  textClassName = "",
  iconBgClassName = "",
  iconClassName = "",
}) => {
  return (
    <Link to={to} className={className}>
      <span className={textClassName}>{label}</span>
      <div className={iconBgClassName}>
        <ArrowRight className={iconClassName} aria-hidden="true" />
      </div>
    </Link>
  );
};

export default BannerCTA;
