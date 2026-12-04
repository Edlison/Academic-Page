import { Children, isValidElement, type ReactNode } from "react";

import { MdxUl } from "@/components/mdx-components/lists";

const previewCount = 10;

export function NewsList({ children }: { children?: ReactNode }) {
  // MDX inserts newline text nodes between list items.
  const entries = Children.toArray(children).filter(isValidElement);
  const older = entries.slice(previewCount);

  return (
    <>
      <MdxUl>{entries.slice(0, previewCount)}</MdxUl>
      {older.length > 0 && (
        <details className="group mt-2">
          <summary className="w-fit cursor-pointer py-1 text-sm font-medium text-[var(--accent-color)] hover:underline focus-visible:underline">
            <span className="group-open:hidden">Show more</span>
            <span className="hidden group-open:inline">Show less</span>
          </summary>
          <MdxUl>{older}</MdxUl>
        </details>
      )}
    </>
  );
}
