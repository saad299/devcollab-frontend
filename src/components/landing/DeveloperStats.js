"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/services/projects";

// Helper function to format stats with + notation
function formatStatNumber(count) {
  if (count <= 20) {
    return count.toString();
  }
  // Round up to nearest 10 and add +
  const rounded = Math.ceil(count / 10) * 10;
  return `${rounded}+`;
}

export default function DeveloperStats() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalDevelopers: 0,
    activeCollaborations: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const projects = await getProjects();

        // Calculate stats from projects data
        // TODO: Replace with actual backend stats endpoint when available
        const totalProjects = projects.length;

        // Extract unique developer usernames from project owners
        const uniqueDevelopers = new Set(
          projects.map(p => p.owner_data?.username).filter(Boolean)
        );
        const totalDevelopers = uniqueDevelopers.size;

        // Count projects that are open and have requests (active collaborations)
        // Since we don't have collaboration_requests_count in the API response,
        // we'll count all open projects as having potential for collaboration
        const activeCollaborations = projects.filter(p => p.is_open).length;

        setStats({
          totalProjects,
          totalDevelopers,
          activeCollaborations,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="h-8 bg-gray-200 rounded mx-auto mb-2 w-16"></div>
              <div className="h-4 bg-gray-200 rounded mx-auto w-24"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
          <p className="font-display text-4xl md:text-5xl font-bold text-blue-500 mb-2">
            {formatStatNumber(stats.totalProjects)}
          </p>
          <p className="font-body text-sm text-gray-600">Projects Posted</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
          <p className="font-display text-4xl md:text-5xl font-bold text-blue-500 mb-2">
            {formatStatNumber(stats.totalDevelopers)}
          </p>
          <p className="font-body text-sm text-gray-600">Active Developers</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
          <p className="font-display text-4xl md:text-5xl font-bold text-blue-500 mb-2">
            {formatStatNumber(stats.activeCollaborations)}
          </p>
          <p className="font-body text-sm text-gray-600">Active Collaborations</p>
        </div>
      </div>
    </section>
  );
}
