import ProjectManager from "./Projects";

function FindProject(id) {
  return ProjectManager.find((project) => project.id === id) || null;
}
export default FindProject;
