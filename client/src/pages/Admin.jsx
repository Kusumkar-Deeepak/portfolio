import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AdminSkills from "../components/admin/AdminSkills";
import AdminProjects from "../components/admin/AdminProjects";
import AdminAchievements from "../components/admin/AdminAchievements";
import {
  HiCode,
  HiLightningBolt,
  HiAcademicCap,
  HiLogout,
} from "react-icons/hi";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("skills");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/admin/login");
  };

  const tabs = [
    { id: "skills", name: "Skills", icon: HiCode },
    { id: "projects", name: "Projects", icon: HiLightningBolt },
    { id: "achievements", name: "Achievements", icon: HiAcademicCap },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-100 dark:from-slate-950 dark:via-slate-900 dark:to-zinc-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-700 dark:text-slate-300">
              Manage your portfolio content
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors"
          >
            <HiLogout size={20} />
            Logout
          </button>
        </motion.div>

        {/* Tabs */}
        <div className="glass rounded-2xl p-2 mb-8 flex gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-accent-dark to-accent text-white shadow-lg"
                    : "text-gray-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "skills" && <AdminSkills />}
          {activeTab === "projects" && <AdminProjects />}
          {activeTab === "achievements" && <AdminAchievements />}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
