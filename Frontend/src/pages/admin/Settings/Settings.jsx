import React, { useState } from "react";
import toast from "react-hot-toast";

import GeneralSettingsCard from "./components/GeneralSettingsCard";
import EmailDeliverabilityCard from "./components/EmailDeliverabilityCard";
import AdminProfileCard from "./components/AdminProfileCard";
import SecuritySettingsCard from "./components/SecuritySettingsCard";
import SubAdminSessionsCard from "./components/SubAdminSessionsCard";

import {
  EditGeneralModal,
  SendTestMailModal,
  UpdateProfileModal,
  ChangePasswordModal,
} from "./components/SettingsModals";

const Settings = () => {
  // State for General Settings
  const [generalSettings, setGeneralSettings] = useState({
    platformName: "Hireshala",
    platformTagline: "Recruit. Connect. Grow.",
    supportEmail: "support@Hireshala.com",
    contactNumber: "+91 98765 43210",
    officialWebsite: "www.Hireshala.com",
    defaultPaginationLimit: "25 items per page",
  });

  // State for Admin Profile
  const [adminProfile, setAdminProfile] = useState({
    name: "Hireshala",
    email: "Hireshala@Hireshala.com",
    phone: "+91 98123 45678",
    role: "SUPER ADMIN",
    lastPasswordUpdate: "Last updated 14 days ago",
  });

  // State for 2FA
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  // State for Sub-Admin Sessions
  const [sessions, setSessions] = useState([
    {
      id: "sess_1",
      initial: "R",
      avatarBg: "bg-[#2563EB]",
      name: "Rohan Verma",
      role: "Operations Sub-Admin",
      deviceType: "laptop",
      deviceName: "MacBook Pro (16-inch)",
      browser: "Chrome 126.0 (macOS)",
      ip: "103.241.228.45",
      location: "Bengaluru, India",
      lastActivity: "ACTIVE NOW",
      isActive: true,
    },
    {
      id: "sess_2",
      initial: "P",
      avatarBg: "bg-[#60A5FA]",
      name: "Priya Nair",
      role: "Recruiter Manager Sub-Admin",
      deviceType: "mobile",
      deviceName: "iPhone 15 Pro",
      browser: "Mobile Safari 17.4",
      ip: "106.51.72.18",
      location: "Mumbai, India",
      lastActivity: "2 hours ago",
      isActive: false,
    },
    {
      id: "sess_3",
      initial: "A",
      avatarBg: "bg-[#64748B]",
      name: "Ankit Gupta",
      role: "Support & Moderation Sub-Admin",
      deviceType: "desktop",
      deviceName: "Windows Workstation",
      browser: "Edge 125.0 (Windows 11)",
      ip: "49.207.210.92",
      location: "Delhi, India",
      lastActivity: "Yesterday, 18:42",
      isActive: false,
    },
  ]);

  // Modal active state: 'edit_general', 'send_test_mail', 'update_profile', 'change_password', null
  const [activeModal, setActiveModal] = useState(null);

  // Modal form states
  const [generalForm, setGeneralForm] = useState({ ...generalSettings });
  const [profileForm, setProfileForm] = useState({ ...adminProfile });
  const [testMailAddress, setTestMailAddress] = useState("admin@Hireshala.com");
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    newPass: "",
    confirmPass: "",
  });

  // Handlers
  const handleSaveGeneral = (e) => {
    e.preventDefault();
    setGeneralSettings({ ...generalForm });
    setActiveModal(null);
    toast.success("General settings updated successfully!");
  };

  const handleSendTestMail = (e) => {
    e.preventDefault();
    setActiveModal(null);
    toast.success(`Test email sent to ${testMailAddress}`);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setAdminProfile({ ...profileForm });
    setActiveModal(null);
    toast.success("Admin profile updated successfully!");
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordForm.newPass !== passwordForm.confirmPass) {
      toast.error("New passwords do not match!");
      return;
    }
    setActiveModal(null);
    setPasswordForm({ current: "", newPass: "", confirmPass: "" });
    toast.success("Password changed successfully!");
  };

  const handleRevokeSession = (id, name) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    toast.success(`Session for ${name} terminated`);
  };

  const handleToggle2FA = () => {
    setIs2FAEnabled(!is2FAEnabled);
    toast.success(
      `Two-Factor Authentication ${!is2FAEnabled ? "enforced" : "disabled"}`
    );
  };

  const handleManageSecurity = () => {
    const el = document.getElementById("security-settings-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen pb-12 font-sans bg-[#F5F8FD]">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1
            className="font-inter font-bold text-[22px] sm:text-[30px] leading-[28px] sm:leading-[40px] tracking-[-0.64px] text-[#0B1C30]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#0B1C30" }}
          >
            Settings
          </h1>
          <p
            className="font-inter font-normal text-[11.5px] sm:text-[16px] leading-[16px] sm:leading-[24px] tracking-normal text-[#45464D] mt-0.5 whitespace-nowrap sm:whitespace-normal truncate sm:truncate-none"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
          >
            Manage your platform configuration and account settings.
          </p>
        </div>

        {/* Card 1: General Settings */}
        <GeneralSettingsCard
          settings={generalSettings}
          onEdit={() => {
            setGeneralForm({ ...generalSettings });
            setActiveModal("edit_general");
          }}
        />

        {/* Card 2: Email & Deliverability Configuration */}
        <EmailDeliverabilityCard
          onSendTestMail={() => setActiveModal("send_test_mail")}
        />

        {/* Card 3: Admin Profile */}
        <AdminProfileCard
          profile={adminProfile}
          onUpdateProfile={() => {
            setProfileForm({ ...adminProfile });
            setActiveModal("update_profile");
          }}
          onChangePassword={() => setActiveModal("change_password")}
          onManageSecurity={handleManageSecurity}
        />

        {/* Card 4: Security Settings */}
        <SecuritySettingsCard
          is2FAEnabled={is2FAEnabled}
          onToggle2FA={handleToggle2FA}
        />

        {/* Card 5: Sub-Admin Active Login Sessions */}
        <SubAdminSessionsCard
          sessions={sessions}
          onRevokeSession={handleRevokeSession}
        />
      </div>

      {/* Modals */}
      <EditGeneralModal
        isOpen={activeModal === "edit_general"}
        onClose={() => setActiveModal(null)}
        formData={generalForm}
        setFormData={setGeneralForm}
        onSave={handleSaveGeneral}
      />

      <SendTestMailModal
        isOpen={activeModal === "send_test_mail"}
        onClose={() => setActiveModal(null)}
        email={testMailAddress}
        setEmail={setTestMailAddress}
        onSend={handleSendTestMail}
      />

      <UpdateProfileModal
        isOpen={activeModal === "update_profile"}
        onClose={() => setActiveModal(null)}
        profileData={profileForm}
        setProfileData={setProfileForm}
        onSave={handleSaveProfile}
      />

      <ChangePasswordModal
        isOpen={activeModal === "change_password"}
        onClose={() => setActiveModal(null)}
        passwordForm={passwordForm}
        setPasswordForm={setPasswordForm}
        onSave={handleChangePassword}
      />
    </div>
  );
};

export default Settings;
