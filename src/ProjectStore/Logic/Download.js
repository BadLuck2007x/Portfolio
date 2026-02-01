import FindProject from "./FilterProject";

export default function DownloadFile(id) {
  const project = FindProject(id);
  if (!project.downloadUri) return;
  const link = document.createElement("a");
  link.href = project.downloadUri;
  link.download = project.title.trim().toLowerCase().replace(/\s+/g, "_");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
