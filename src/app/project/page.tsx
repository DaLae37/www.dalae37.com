import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { ProjectBrowser } from "@/components/project-browser";
import { projectRepositories, projects } from "@/data/projects";
import { resourceUrl } from "@/lib/resource";

export const metadata: Metadata = {
  title: "프로젝트",
  description: "DaLae37의 프로젝트 및 포트폴리오",
};

export default function ProjectPage() {
  const publishedProjects = projects.flatMap(({ image, imageCaption, additionalImages = [], publication, repositories = [], ...project }) => {
    if (publication.web !== true || !image) {
      return [];
    }

    const publicRepositories = repositories
      .filter((fullName) => projectRepositories[fullName].visibility === "public")
      .map((fullName) => ({
        name: fullName.split("/")[1],
        url: `https://github.com/${fullName}`,
        topics: projectRepositories[fullName].topics,
      }));

    if (publicRepositories.length === 0) {
      return [];
    }

    const screenshots = [{ image, caption: imageCaption ?? project.title }, ...additionalImages]
      .map(({ image, caption }) => ({ url: resourceUrl(image), caption }));

    return [{ ...project, screenshots, repositories: publicRepositories }];
  });

  return (
    <div className="section-shell page-stack">
      <PageHeading
        title="프로젝트"
        action={<a className="button" href={`${resourceUrl("/project/portfolio.pdf")}#view=FitH&zoom=page-width&navpanes=0&pagemode=none`} target="_blank" rel="noreferrer noopener">포트폴리오 PDF</a>}
      />

      <ProjectBrowser projects={publishedProjects} />
    </div>
  );
}
