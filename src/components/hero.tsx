import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reportMeta } from "@/lib/report-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-700/30 via-transparent to-transparent" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-4 inline-flex items-center rounded-full border border-neutral-600 bg-white/5 px-4 py-1.5 text-sm font-medium text-neutral-300">
            {reportMeta.subtitle}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {reportMeta.title}
          </h1>

          <p className="mt-6 text-lg text-neutral-400">
            Prepared by{" "}
            <span className="font-medium text-white">{reportMeta.author}</span>
            {" | "}
            {reportMeta.dateShort}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#table-of-contents">
              <Button
                size="lg"
                className="h-11 bg-white px-6 text-neutral-900 hover:bg-neutral-100"
              >
                Read the Report
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-neutral-600 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
