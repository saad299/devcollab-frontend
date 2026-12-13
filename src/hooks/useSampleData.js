import { useState, useEffect, useCallback } from "react";

function useSampleData() {
  const [sampleUsers, setSampleUsers] = useState([]);
  const [sampleProjects, setSampleProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSampleData() {
      try {
        setLoading(true);
        const response = await fetch("/sample-data.json");

        if (!response.ok) {
          // If file doesn't exist (404), treat as no sample data
          if (response.status === 404) {
            setSampleUsers([]);
            setSampleProjects([]);
            setError(null);
            return;
          }
          throw new Error(`Failed to load sample data: ${response.status}`);
        }

        const data = await response.json();

        // Add is_sample_data flag to all items
        const usersWithFlag = (data.users || []).map((user) => ({
          ...user,
          is_sample_data: true,
        }));

        const projectsWithFlag = (data.projects || []).map((project) => ({
          ...project,
          is_sample_data: true,
          // Add owner_data structure to match backend API format
          owner_data: {
            username: project.owner_username,
          },
          // Convert comma-separated strings to arrays
          tech_stack_list: project.tech_stack
            ? project.tech_stack.split(",").map((s) => s.trim())
            : [],
          roles_list: project.roles_needed
            ? project.roles_needed.split(",").map((s) => s.trim())
            : [],
        }));

        setSampleUsers(usersWithFlag);
        setSampleProjects(projectsWithFlag);
        setError(null);
      } catch (err) {
        // Gracefully handle errors - if sample data fails to load, just continue without it
        console.warn("Sample data loading failed:", err.message);
        setSampleUsers([]);
        setSampleProjects([]);
        setError(null); // Don't show error to users, just skip sample data
      } finally {
        setLoading(false);
      }
    }

    loadSampleData();
  }, []);

  // Helper function to merge sample projects with real projects
  const mergeProjects = useCallback((realProjects) => {
    if (loading) return realProjects;
    return [...realProjects, ...sampleProjects];
  }, [loading, sampleProjects]);

  // Helper function to get sample user by username
  const getSampleUser = useCallback((username) => {
    return sampleUsers.find((user) => user.username === username);
  }, [sampleUsers]);

  // Helper function to get sample projects by owner username
  const getSampleProjectsByOwner = useCallback((username) => {
    return sampleProjects.filter(
      (project) => project.owner_username === username
    );
  }, [sampleProjects]);

  return {
    sampleUsers,
    sampleProjects,
    loading,
    error,
    mergeProjects,
    getSampleUser,
    getSampleProjectsByOwner,
  };
}

export default useSampleData;
