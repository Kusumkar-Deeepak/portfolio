import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiPlus, HiPencil, HiTrash } from "react-icons/hi";
import { fetchSkills } from "../../services/api";
import { createSkill, updateSkill, deleteSkill } from "../../services/adminApi";

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    items: "",
    order: 1,
  });

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const data = await fetchSkills();
      setSkills(data);
    } catch (error) {
      console.error("Failed to load skills:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const skillData = {
        ...formData,
        items: formData.items.split(",").map((item) => item.trim()),
      };

      if (editingId) {
        await updateSkill(editingId, skillData);
      } else {
        await createSkill(skillData);
      }

      loadSkills();
      resetForm();
    } catch (error) {
      alert("Failed to save skill: " + error.message);
    }
  };

  const handleEdit = (skill) => {
    setEditingId(skill._id);
    setFormData({
      category: skill.category,
      items: skill.items.join(", "),
      order: skill.order || 1,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      try {
        await deleteSkill(id);
        loadSkills();
      } catch (error) {
        alert("Failed to delete skill: " + error.message);
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ category: "", items: "", order: 1 });
  };

  if (loading) {
    return <div className="text-center py-8">Loading skills...</div>;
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
          Add New Skill Category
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
            {editingId ? "Edit Skill Category" : "Add Skill Category"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Category Name
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="e.g., Frontend Development"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Skills (comma-separated)
              </label>
              <textarea
                value={formData.items}
                onChange={(e) =>
                  setFormData({ ...formData, items: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="React, Next.js, TypeScript, Tailwind CSS"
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

      {/* Skills List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <motion.div
            key={skill._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-3">
              <h4 className="text-lg font-bold text-gray-900 dark:text-slate-100">
                {skill.category}
              </h4>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(skill)}
                  className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  <HiPencil size={16} />
                </button>
                <button
                  onClick={() => handleDelete(skill._id)}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  <HiTrash size={16} />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {skill.items.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-light text-sm rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminSkills;
