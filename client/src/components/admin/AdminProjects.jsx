import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiPlus, HiPencil, HiTrash } from "react-icons/hi";
import { fetchProjects } from "../../services/api";
import {
  createProject,
  updateProject,
  deleteProject,
} from "../../services/adminApi";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    order: 1,
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const projectData = {
        ...formData,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
      };

      if (editingId) {
        await updateProject(editingId, projectData);
      } else {
        await createProject(projectData);
      }

      loadProjects();
      resetForm();
    } catch (error) {
      alert("Failed to save project: " + error.message);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      tags: project.tags.join(", "),
      image: project.image,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      featured: project.featured || false,
      order: project.order || 1,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProject(id);
        loadProjects();
      } catch (error) {
        alert("Failed to delete project: " + error.message);
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      tags: "",
      image: "",
      liveUrl: "",
      githubUrl: "",
      featured: false,
      order: 1,
    });
  };

  if (loading) {
    return <div className="text-center py-8">Loading projects...</div>;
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
          Add New Project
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
            {editingId ? "Edit Project" : "Add Project"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  placeholder="Project Name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  Image Path
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  placeholder="/src/project_img/project.png"
                  required
                />
              </div>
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
                rows={4}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="Project description..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                placeholder="React, Node.js, MongoDB"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  Live URL
                </label>
                <input
                  type="url"
                  value={formData.liveUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, liveUrl: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  placeholder="https://project.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={formData.githubUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, githubUrl: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  placeholder="https://github.com/username/repo"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-slate-200 mb-2">
                  Display Order
                </label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      order: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-gray-300 dark:border-slate-600/20 text-gray-900 dark:text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  min="1"
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) =>
                    setFormData({ ...formData, featured: e.target.checked })
                  }
                  className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent"
                />
                <label
                  htmlFor="featured"
                  className="text-sm font-medium text-gray-800 dark:text-slate-200"
                >
                  Featured Project
                </label>
              </div>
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

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-xl p-4"
          >
            {project.featured && (
              <span className="inline-block px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-medium rounded mb-2">
                Featured
              </span>
            )}
            <h4 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-2">
              {project.title}
            </h4>
            <p className="text-sm text-gray-700 dark:text-slate-300 mb-3 line-clamp-2">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1 mb-3">
              {project.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(project)}
                className="flex-1 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
              >
                <HiPencil className="inline mr-1" size={14} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(project._id)}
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

export default AdminProjects;
