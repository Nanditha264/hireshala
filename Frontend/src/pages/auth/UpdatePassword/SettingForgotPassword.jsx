
import { useNavigate } from "react-router-dom";
import ForgotPasswordIllustration from "../../../assets/icons/forgot-password-illustration.png";
import ForgotPasswordModalContent from "../components/ForgotPasswordModalContent";

const SETTINGS_ROUTE = "/candidate/settings";

export default function SettingForgotPassword({ onClose, portal = "candidate" }) {
  const navigate = useNavigate();

  const handleSubmitSuccess = () => {
    onClose?.();
    navigate(SETTINGS_ROUTE);
  };

  return (
    <ForgotPasswordModalContent
      onClose={onClose}
      onSubmitSuccess={handleSubmitSuccess}
      illustrationSrc={ForgotPasswordIllustration}
      useGradientLeft={true}
      showPopupOnSend={true}
      portal={portal}
    />
  );
}