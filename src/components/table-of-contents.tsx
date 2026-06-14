import { ArrowRight, List } from "lucide-react";
import { reportSections } from "@/lib/report-data";

export function TableOfContents() {
  return (
    <section id="table-of-contents" className="scroll-mt-24 border-b border-neutral-200 bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm font-medium text-neutral-600">
            <List className="h-4 w-4" />
            Table of Contents
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Report Sections
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-neutral-600">
            Navigate directly to any section of the report. Click a section to
            scroll smoothly to its content.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {reportSections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="group flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-5 transition-all hover:border-neutral-900 hover:shadow-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-sm font-semibold text-neutral-900 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                {section.number}
              </span>
              <span className="flex-1 text-sm font-medium leading-snug text-neutral-800 sm:text-base">
                {section.title}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-neutral-900" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
