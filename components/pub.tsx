import type { ReactNode } from "react";

type PubProps = {
  name: string;
  conference: string;
  authors: string;
  pdfUrl?: string;
  codeUrl?: string;
  resources?: { label: string; href: string }[];
};

function formatAuthors(authors: string): ReactNode[] {
  return authors.split("Bolin Shen").flatMap((part, index, parts) =>
    index === parts.length - 1
      ? [part]
      : [part, <strong key={`author-${index}`}>Bolin Shen</strong>],
  );
}

export function Pub({
  name,
  conference,
  authors,
  pdfUrl = "https://arxiv.org",
  codeUrl = "https://github.com/LabRAI",
  resources = [
    { label: "PDF", href: pdfUrl },
    { label: "Code", href: codeUrl },
  ],
}: PubProps) {
  return (
    <>
      <div className="bg-white p-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
        <div className="flex items-center text-sm mt-1 link-invert">
          <p className="text-gray-500 italic mr-4">{conference}</p>
          {resources.map(({ label, href }) => (
            <a
              key={label}
              className="px-2.5 py-1 rounded-lg text-xs font-medium !bg-[color-mix(in_srgb,var(--accent-color)_9%,white)] capitalize mr-2"
              href={href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {label}
            </a>
          ))}
        </div>
        <p className="text-gray-700 text-sm mt-2">{formatAuthors(authors)}</p>
      </div>

      <div className="border-t border-gray-300 my-6" />
    </>
  );
}
