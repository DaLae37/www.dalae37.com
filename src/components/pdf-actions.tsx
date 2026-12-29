import { DownloadIcon, OpenIcon } from "@/components/icons";
import { resourceUrl } from "@/lib/resource";

export function PdfActions({ path, title, openLabel }: { path: string; title: string; openLabel?: string }) {
  const downloadName = path.slice(path.lastIndexOf("/") + 1).replace(/\.pdf$/, "_dalae37.pdf");

  return (
    <>
      <a
        className="button button-primary"
        href={`${resourceUrl(path)}#view=FitH&zoom=page-width&navpanes=0&pagemode=none`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`${openLabel ?? title} 새 창에서 보기`}
      >
        {openLabel ?? "새 창에서 보기"}
        <OpenIcon />
      </a>
      <a className="button" href={`/resource${path}`} download={downloadName} aria-label={`${title} PDF 다운로드`}>
        PDF 다운로드
        <DownloadIcon />
      </a>
    </>
  );
}
