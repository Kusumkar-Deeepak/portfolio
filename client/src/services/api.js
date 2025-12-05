import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Skills
export const fetchSkills = async () => {
  try {
    const response = await api.get("/skills");
    return response.data;
  } catch (error) {
    console.error("Error fetching skills:", error);
    throw new Error("Failed to fetch skills");
  }
};

// Projects
export const fetchProjects = async () => {
  try {
    const response = await api.get("/projects");
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw new Error("Failed to fetch projects");
  }
};

// Achievements
export const fetchAchievements = async () => {
  try {
    const response = await api.get("/achievements");
    return response.data;
  } catch (error) {
    console.error("Error fetching achievements:", error);
    throw new Error("Failed to fetch achievements");
  }
};

// Contact Form
export const submitContact = async (formData) => {
  try {
    const response = await api.post("/contact", formData);
    return response.data;
  } catch (error) {
    console.error("Error submitting contact form:", error);
    throw new Error("Failed to submit contact form");
  }
};

export default api;
