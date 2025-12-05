import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Skills
export const createSkill = async (skillData) => {
  const response = await axios.post(`${API_URL}/admin/skills`, skillData);
  return response.data;
};

export const updateSkill = async (id, skillData) => {
  const response = await axios.put(`${API_URL}/admin/skills/${id}`, skillData);
  return response.data;
};

export const deleteSkill = async (id) => {
  const response = await axios.delete(`${API_URL}/admin/skills/${id}`);
  return response.data;
};

// Projects
export const createProject = async (projectData) => {
  const response = await axios.post(`${API_URL}/admin/projects`, projectData);
  return response.data;
};

export const updateProject = async (id, projectData) => {
  const response = await axios.put(
    `${API_URL}/admin/projects/${id}`,
    projectData
  );
  return response.data;
};

export const deleteProject = async (id) => {
  const response = await axios.delete(`${API_URL}/admin/projects/${id}`);
  return response.data;
};

// Achievements
export const createAchievement = async (achievementData) => {
  const response = await axios.post(
    `${API_URL}/admin/achievements`,
    achievementData
  );
  return response.data;
};

export const updateAchievement = async (id, achievementData) => {
  const response = await axios.put(
    `${API_URL}/admin/achievements/${id}`,
    achievementData
  );
  return response.data;
};

export const deleteAchievement = async (id) => {
  const response = await axios.delete(`${API_URL}/admin/achievements/${id}`);
  return response.data;
};
