import React from "react";
import microsoftLogoImg from "../../../../assets/icons/Company/microsoft_border.svg";
import swiggyLogoImg from "../../../../assets/icons/Company/swiggy.svg";
import tcsLogoImg from "../../../../assets/icons/Company/tcs.svg";
import accentureLogoImg from "../../../../assets/images/logo/accenture.svg";
import flipkartLogoImg from "../../../../assets/images/logo/flipkart.svg";
import infosysLogoImg from "../../../../assets/images/logo/infosys.svg";
import amazonLogoImg from "../../../../assets/icons/Amazon.svg";
import googleLogoImg from "../../../../assets/images/logo/google-icon-logo-svgrepo-com 1.svg";
import mercedesLogoImg from "../../../../assets/images/logo/mercedes-benz-logo-6 2.svg";

export const GoogleLogo = () => (
  <img
    src={googleLogoImg}
    alt="Google Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const MercedesLogo = () => (
  <img
    src={mercedesLogoImg}
    alt="Mercedes Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const SpotifyLogo = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 flex-shrink-0">
    <circle cx="12" cy="12" r="12" fill="#1DB954" />
    <path
      fill="#FFFFFF"
      d="M17.9 16.4c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.2-.8-.5-.1-.4.2-.7.5-.8 4.1-1 7.6-.5 10.4 1.2.3.1.4.6.1.9zm1.2-2.8c-.3.4-.8.5-1.2.3-2.9-1.8-7.3-2.3-10.7-1.3-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 3.9-1.2 8.8-.6 12.1 1.4.4.2.5.7.3 1.1zm.1-2.9C15.8 8.8 9.9 8.6 6.5 9.7c-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.9-1.2 10.4-1 14.4 1.4.5.3.6.9.3 1.4-.2.4-.8.6-1.3.3z"
    />
  </svg>
);

export const AccentureLogo = () => (
  <img
    src={accentureLogoImg}
    alt="Accenture Logo"
    className="h-6 w-auto max-w-[90px] object-contain shrink-0"
  />
);

export const TCSLogo = () => (
  <img
    src={tcsLogoImg}
    alt="TCS Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const MicrosoftLogo = () => (
  <img
    src={microsoftLogoImg}
    alt="Microsoft Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const SwiggyLogo = () => (
  <img
    src={swiggyLogoImg}
    alt="Swiggy Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const FlipkartLogo = () => (
  <img
    src={flipkartLogoImg}
    alt="Flipkart Logo"
    className="h-9 w-auto max-w-[100px] object-contain shrink-0"
  />
);

export const InfosysLogo = () => (
  <img
    src={infosysLogoImg}
    alt="Infosys Logo"
    className="h-9 w-auto max-w-[100px] object-contain shrink-0"
  />
);

export const AmazonLogo = () => (
  <img
    src={amazonLogoImg}
    alt="Amazon Logo"
    className="w-8 h-8 object-contain shrink-0"
  />
);

export const DefaultLogo = ({ name }) => {
  const initial = name ? name.charAt(0).toUpperCase() : "C";
  const colors = [
    "bg-blue-600",
    "bg-emerald-600",
    "bg-purple-600",
    "bg-amber-600",
    "bg-indigo-600",
    "bg-rose-600",
  ];
  const charCode = name ? name.charCodeAt(0) : 0;
  const color = colors[charCode % colors.length];

  return (
    <div
      className={`w-8 h-8 rounded-full ${color} text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0`}
    >
      {initial}
    </div>
  );
};

export default function CompanyLogo({ logoType, name }) {
  switch (logoType?.toLowerCase()) {
    case "google":
      return <GoogleLogo />;
    case "mercedes":
    case "mercedes benz":
      return <MercedesLogo />;
    case "spotify":
      return <SpotifyLogo />;
    case "accenture":
      return <AccentureLogo />;
    case "tcs":
    case "tata consultancy services":
      return <TCSLogo />;
    case "microsoft":
      return <MicrosoftLogo />;
    case "swiggy":
      return <SwiggyLogo />;
    case "flipkart":
      return <FlipkartLogo />;
    case "infosys":
      return <InfosysLogo />;
    case "amazon":
      return <AmazonLogo />;
    default:
      return <DefaultLogo name={name} />;
  }
}
