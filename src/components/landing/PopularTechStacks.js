"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProjects } from "@/services/projects";

export default function PopularTechStacks() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedTech, setSelectedTech] = useState("All");
  const [loading, setLoading] = useState(true);
  const [techStacks, setTechStacks] = useState([]);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
        setFilteredProjects(data.slice(0, 6)); // Show first 6 projects initially

        // Extract unique tech stacks
        const allTechStacks = new Set();
        data.forEach(project => {
          // Use tech_stack_list if available (parsed array), otherwise parse tech_stack string
          const techs = project.tech_stack_list || [];
          if (Array.isArray(techs)) {
            techs.forEach(tech => allTechStacks.add(tech));
          } else if (project.tech_stack) {
            // Handle comma-separated string as fallback
            project.tech_stack.split(',').forEach(tech => {
              const trimmed = tech.trim();
              if (trimmed) allTechStacks.add(trimmed);
            });
          }
        });

        setTechStacks(["All", ...Array.from(allTechStacks).sort()]);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedTech === "All") {
      setFilteredProjects(projects.slice(0, 6));
    } else {
      const filtered = projects.filter(project => {
        const techs = project.tech_stack_list || [];
        if (Array.isArray(techs)) {
          return techs.includes(selectedTech);
        } else if (project.tech_stack) {
          return project.tech_stack.toLowerCase().includes(selectedTech.toLowerCase());
        }
        return false;
      });
      setFilteredProjects(filtered.slice(0, 6));
    }
  }, [selectedTech, projects]);

  if (loading) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
          Browse by Tech Stack
        </h2>
        <div className="flex flex-wrap gap-2 mb-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-9 bg-gray-200 rounded-full w-24"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="h-6 bg-gray-200 rounded mb-2 w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded mb-4 w-full"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                <div className="h-6 bg-gray-200 rounded-full w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <h2 className="font-display text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
        Browse by Tech Stack
      </h2>

      {/* Tech Stack Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {techStacks.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedTech === tech
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <Link
              key={project.project_id}
              href={`/projects/${project.project_id}`}
              className="bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors block"
            >
              <h3 className="font-display text-lg font-semibold text-gray-900 mb-2 line-clamp-1 hover:text-blue-500 transition-colors">
                {project.title}
              </h3>
              <p className="font-body text-sm text-gray-500 mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {Array.isArray(project.tech_stack_list) ? (
                  project.tech_stack_list.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-blue-100 text-blue-900 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="text-xs bg-blue-100 text-blue-900 px-2 py-1 rounded-full">
                    {project.tech_stack?.split(',')[0]?.trim() || "Tech Stack"}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-14 text-center">
          <p className="font-body text-gray-500 text-sm">
            No projects found for <span className="font-semibold">{selectedTech}</span>.
          </p>
        </div>
      )}
    </section>
  );
}
