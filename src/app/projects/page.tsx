import ProjectsClient from "./projects-client";
import { getProjects, getAllTags } from "@/content/projects";

export default function ProjectsPage() {
  return <ProjectsClient projects={getProjects()} allTags={getAllTags()} />;
}