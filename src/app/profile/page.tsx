import type { Metadata } from "next";
import { IconHintLink } from "@/components/icon-hint-link";
import { PageHeading } from "@/components/page-heading";
import { PdfActions } from "@/components/pdf-actions";
import { PdfViewer } from "@/components/pdf-viewer";
import { ProfileIcon } from "@/components/profile-icon";
import { profileGroups, profileLinks } from "@/data/profile";

export const metadata: Metadata = {
  title: "프로필",
  description: "DaLae37의 프로필",
};

const profileDocuments = [
  {
    title: "이력서",
    path: "/profile/resume.pdf",
  },
  {
    title: "경력기술서",
    path: "/profile/career-description.pdf",
  },
] as const;

export default function ProfilePage() {
  return (
    <div className="section-shell page-stack">
      <PageHeading title="프로필" />

      <dl className="profile-details">
        {profileGroups.map((group) => (
          <div className="profile-row" key={group.title}>
            <dt>{group.title}</dt>
            <dd>
              <ul className="profile-skills" role="list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <section className="profile-links-section" aria-labelledby="profile-links-title">
        <h2 id="profile-links-title">온라인 프로필</h2>
        <div className="social-nav profile-links">
          {profileLinks.map((item, index) => (
            <IconHintLink
              key={item.href}
              align={index === 0 ? "start" : index === profileLinks.length - 1 ? "end" : "center"}
              hint={`${item.label} 프로필 열기`}
              hintId={`profile-link-hint-${index}`}
              href={item.href}
              label={item.label}
              target="_blank"
              rel="noreferrer noopener"
            >
              <ProfileIcon name={item.label} />
            </IconHintLink>
          ))}
        </div>
      </section>

      <section className="profile-documents" aria-label="이력서 및 경력기술서">
        {profileDocuments.map((document) => {
          const viewerUrl = `/resource${document.path}`;

          return (
            <article className="document-panel" key={document.path}>
              <div className="document-header">
                <h2>{document.title}</h2>
                <div className="document-actions">
                  <PdfActions path={document.path} title={document.title} />
                </div>
              </div>

              <PdfViewer fileUrl={viewerUrl} title={document.title} />
            </article>
          );
        })}
      </section>
    </div>
  );
}
