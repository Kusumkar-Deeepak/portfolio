import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiPlus, HiPencil, HiTrash } from "react-icons/hi";
import { fetchAchievements } from "../../services/api";
import {
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from "../../services/adminApi";

const AdminAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    icon: "trophy",
    title: "",
    description: "",
    date: "",
    order: 1,
  });

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const data = await fetchAchievements();
      setAchievements(data);
    } catch (error) {
      console.error("Failed to load achievements:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateAchievement(editingId, formData);
      } else {
        await createAchievement(formData);
      }

      loadAchievements();
      resetForm();
    } catch (error) {
      alert("Failed to save achievement: " + error.message);
    }
  };

  const handleEdit = (achievement) => {
    setEditingId(achievement._id);
    setFormData({
      icon: achievement.icon,
      title: achievement.title,
      description: achievement.description,
      date: achievement.date,
      order: achievement.order || 1,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this achievement?")) {
      try {
        await deleteAchievement(id);
        loadAchievements();
      } catch (error) {
        alert("Failed to delete achievement: " + error.message);
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      icon: "trophy",
      title: "",
      description: "",
      date: "",
      order: 1,
    });
  };

  if (loading) {
    return <div className="text-center py-8">Loading achievements...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Add Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-dark to-accent text-white rounded-xl hover:shadow-lg transition-all"
        >
          <HiPlus size={20} />
          Add New Achievement
        </button>
      )}

      {/* Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">
            {editingId ? "Edit Achievement" : "Add Achievement"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  Icon Type
                </label>
                <select
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData({ ...formData, icon: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  required
                >
                  <option value="trophy">Trophy</option>
                  <option value="star">Star</option>
                  <option value="academic">Academic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  Date
                </label>
                <input
                  type="text"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  placeholder="2025 or 2024-Present"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="Achievement Title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="Achievement description..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Display Order
              </label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) =>
                  setFormData({ ...formData, order: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                min="1"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-accent-dark to-accent text-white rounded-xl hover:shadow-lg transition-all"
              >
                {editingId ? "Update" : "Create"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2 bg-gray-300 dark:bg-slate-700 text-gray-800 dark:text-slate-200 rounded-xl hover:bg-gray-400 dark:hover:bg-slate-600 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Achievements List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <motion.div
            key={achievement._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-accent font-medium">
                {achievement.date}
              </span>
              <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">
                {achievement.icon}
              </span>
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">
              {achievement.title}
            </h4>
            <p className="text-sm text-gray-700 dark:text-slate-300 mb-3 line-clamp-2">
              {achievement.description}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(achievement)}
                className="flex-1 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
              >
                <HiPencil className="inline mr-1" size={14} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(achievement._id)}
                className="flex-1 p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
              >
                <HiTrash className="inline mr-1" size={14} />
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminAchievements;
