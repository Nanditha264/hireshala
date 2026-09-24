import PostLoginSidebar from "../Dashboard/component/PostLoginSidebar";
import PostLoginHeader from "../Dashboard/component/PostLoginHeader";

import MyProfile from "./MyProfile.jsx";

const ProfileLayout = () => {
  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-800 relative">
      {/* Sidebar */}
      <PostLoginSidebar />

      {/* Main Content Area - Responsive margin for sidebar */}
      <div className="lg:ml-[304px] min-h-screen flex flex-col transition-all duration-300">
        {/* Header */}
        <PostLoginHeader title="My Profile" />

        {/* Profile Content */}
        <main className="flex-1 w-full">
          <MyProfile />
        </main>
      </div>
    </div>
  );
};

export default ProfileLayout;