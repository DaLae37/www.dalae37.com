"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GithubIcon } from "@/components/icons";
import type { Project } from "@/data/projects";

export type ProjectBrowserItem = Pick<Project, "slug" | "title" | "description" | "classification" | "searchTerms" | "compactPreview"> & {
  screenshots: readonly { url: string; caption: string }[];
  repositories: readonly {
    name: string;
    url: string;
    topics: readonly string[];
  }[];
};

type ProjectBrowserProps = {
  projects: readonly ProjectBrowserItem[];
};

function normalizeSearchText(value: string) {
  return value.normalize("NFKC").toLocaleLowerCase("ko-KR");
}

function ProjectTags({ project }: { project: ProjectBrowserItem }) {
  const { technology, type } = project.classification;

  return (
    <span className="project-tags">
      <span className="visually-hidden">분류: </span>
      {technology ? `${technology} · ${type}` : type}
    </span>
  );
}

export function ProjectBrowser({ projects }: ProjectBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectBrowserItem | null>(null);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects = useMemo(() => {
    const terms = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);

    if (terms.length === 0) {
      return projects;
    }

    return projects.filter((project) => {
      const searchableText = normalizeSearchText([
        project.title,
        project.classification.technology ?? "",
        project.classification.type,
        ...(project.searchTerms ?? []),
        ...project.repositories.flatMap((repository) => repository.topics),
      ].join(" "));

      return terms.every((term) => searchableText.includes(term));
    });
  }, [projects, query]);

  useEffect(() => {
    if (selectedProject && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      dialogRef.current.scrollTop = 0;
    }
  }, [selectedProject]);

  return (
    <>
      <div className="project-toolbar" role="search">
        <label className="project-search" htmlFor="project-search-input">
          <span className="visually-hidden">프로젝트 검색</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            ref={searchRef}
            id="project-search-input"
            name="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제목 또는 태그 검색"
            aria-controls="project-results"
            autoComplete="off"
          />
        </label>
        <p className="project-result-count" role="status" aria-live="polite">
          {filteredProjects.length}개 프로젝트
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        <ul className="project-grid" id="project-results">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <button
                className="project-item"
                type="button"
                aria-controls="project-dialog"
                aria-haspopup="dialog"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setScreenshotIndex(0);
                  setSelectedProject(project);
                }}
              >
                <span className="project-media" data-compact={project.compactPreview}>
                  <img src={project.screenshots[0].url} alt="" loading="lazy" />
                </span>
                <span className="project-content">
                  <strong className="project-title">{project.title}</strong>
                  <ProjectTags project={project} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="project-empty" id="project-results">
          <p>검색 조건에 맞는 프로젝트가 없습니다.</p>
          <button
            className="button"
            type="button"
            onClick={() => {
              setQuery("");
              searchRef.current?.focus();
            }}
          >
            검색 지우기
          </button>
        </div>
      )}

      <dialog
        className="project-dialog"
        id="project-dialog"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => {
          setSelectedProject(null);
          requestAnimationFrame(() => lastTriggerRef.current?.focus());
        }}
      >
        {selectedProject ? (
          <div className="project-dialog-panel">
            <div className="project-dialog-body">
              <header className="project-dialog-header">
                <div>
                  <h2 id="project-dialog-title">{selectedProject.title}</h2>
                  <ProjectTags project={selectedProject} />
                </div>
                <form method="dialog">
                  <button className="button project-dialog-close" type="submit">
                    닫기
                  </button>
                </form>
              </header>

              <div className="project-dialog-media" data-compact={selectedProject.compactPreview}>
                <img
                  src={selectedProject.screenshots[screenshotIndex].url}
                  alt={selectedProject.screenshots[screenshotIndex].caption}
                />
              </div>

              {selectedProject.screenshots.length > 1 ? (
                <div className="project-screenshots" role="group" aria-label="스크린샷 선택">
                  {selectedProject.screenshots.map(({ url, caption }, index) => (
                    <button
                      className="button"
                      type="button"
                      key={url}
                      aria-pressed={screenshotIndex === index}
                      onClick={() => setScreenshotIndex(index)}
                    >
                      {caption}
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="project-dialog-description">
                {(selectedProject.description ?? "프로젝트 설명을 준비 중입니다.").split("\n\n").map((paragraph) => {
                  const [lead, ...lines] = paragraph.split("\n");

                  return (
                    <p key={lead}>
                      {lines.length ? <strong>{lead}</strong> : lead}
                      {lines.join("\n")}
                    </p>
                  );
                })}
              </div>

              {selectedProject.repositories.length ? (
                <section className="project-dialog-repositories" aria-labelledby="project-dialog-repositories-title">
                  <h3 id="project-dialog-repositories-title">GitHub 저장소</h3>
                  <ul className="project-repository-list" role="list">
                    {selectedProject.repositories.map((repository) => (
                      <li key={repository.url}>
                        <a
                          className="project-repository-link"
                          href={repository.url}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <GithubIcon />
                          {repository.name}
                        </a>
                        {repository.topics.length ? (
                          <ul className="project-topic-list" aria-label={`${repository.name} Topics`}>
                            {repository.topics.map((topic) => (
                              <li key={topic}>{topic}</li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
