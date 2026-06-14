import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Globe,
  Lightbulb,
  Megaphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { PriorityBadge } from "@/components/report/priority-badge";
import { SectionHeader } from "@/components/report/section-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  channelStrategy,
  competitors,
  flexdokAudience,
  flextractAudience,
  productAnalysis,
  products,
} from "@/lib/report-data";

function InsightList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-neutral-600">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ReportTable({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Card className="overflow-hidden border-neutral-200 bg-white shadow-sm">
      <CardContent className="p-0">{children}</CardContent>
    </Card>
  );
}

function TableHeadRow({ children }: { children: React.ReactNode }) {
  return (
    <TableRow className="border-neutral-200 bg-neutral-100 hover:bg-neutral-100">
      {children}
    </TableRow>
  );
}

function TableHeadCell({ children }: { children: React.ReactNode }) {
  return (
    <TableHead className="px-4 py-3 font-semibold text-neutral-900">
      {children}
    </TableHead>
  );
}

export function ExecutiveSummary() {
  return (
    <section id="executive-summary" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="01"
          title="Executive Summary"
          description="A high-level overview of the opportunity and proposed direction."
        />

        <Card className="border-neutral-200 bg-neutral-50 shadow-sm">
          <CardContent className="space-y-6 pt-6 text-lg leading-relaxed text-neutral-700">
            <p>
              Flex Business is a young SaaS company based in Tangier with four
              digital products. While the products have potential, the company
              currently has very low visibility in the market and lacks a
              structured marketing approach.
            </p>
            <p>
              After analyzing the products, target audiences, and local
              competition, I see a clear opportunity for Flex Business to grow
              — particularly with Flextract and FlexDok. However, this growth
              requires focused marketing efforts, clear positioning, and
              consistent execution.
            </p>
            <p>
              This report presents an analysis of the current situation and a
              practical marketing strategy. I am ready to take responsibility
              for marketing activities and help Flex Business increase its
              visibility and attract customers.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function CompanyOverview() {
  return (
    <section id="products" className="scroll-mt-24 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="02"
          title="Company & Product Overview"
          description="Understanding Flex Business and its current product portfolio."
        />

        <div className="mb-8 space-y-4 text-neutral-600">
          <p className="leading-relaxed">
            Flex Business is a SaaS company founded in 2022 and based in
            Tangier, Morocco. The company develops and sells its own software
            tools.
          </p>
          <p className="font-semibold text-neutral-900">Current Products:</p>
        </div>

        <ReportTable>
          <Table>
            <TableHeader>
              <TableHeadRow>
                <TableHeadCell>Product</TableHeadCell>
                <TableHeadCell>Website</TableHeadCell>
                <TableHeadCell>Main Function</TableHeadCell>
                <TableHeadCell>Strength</TableHeadCell>
                <TableHeadCell>Notes</TableHeadCell>
              </TableHeadRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.name} className="border-neutral-200">
                  <TableCell className="px-4 py-3 font-semibold text-neutral-900">
                    {product.name}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <a
                      href={`https://${product.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline-offset-2 hover:underline"
                    >
                      {product.website}
                    </a>
                  </TableCell>
                  <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-neutral-600">
                    {product.mainFunction}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={product.strength} />
                  </TableCell>
                  <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-neutral-600">
                    {product.notes}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTable>
      </div>
    </section>
  );
}

export function ProductAnalysis() {
  return (
    <section id="product-analysis" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="03"
          title="Product Analysis & Prioritization"
          description="After reviewing all products, here is my assessment."
        />

        <ReportTable>
          <Table>
            <TableHeader>
              <TableHeadRow>
                <TableHeadCell>Product</TableHeadCell>
                <TableHeadCell>Market Potential</TableHeadCell>
                <TableHeadCell>Competition Level</TableHeadCell>
                <TableHeadCell>Ease of Marketing</TableHeadCell>
                <TableHeadCell>Recommendation</TableHeadCell>
              </TableHeadRow>
            </TableHeader>
            <TableBody>
              {productAnalysis.map((row) => (
                <TableRow key={row.product} className="border-neutral-200">
                  <TableCell className="px-4 py-3 font-semibold text-neutral-900">
                    {row.product}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.marketPotential} />
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.competitionLevel} />
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.easeOfMarketing} />
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.recommendation} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTable>

        <Card className="mt-8 border-neutral-300 bg-neutral-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-neutral-900">
              <Lightbulb className="h-5 w-5" />
              Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="leading-relaxed text-neutral-700">
            Flex Business should focus primarily on Flextract in the beginning,
            followed by FlexDok. These two products have clearer value and
            better potential compared to FlexSign and Wehook.
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function TargetAudience() {
  return (
    <section id="target-audience" className="scroll-mt-24 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="04"
          title="Target Audience Analysis"
          description="Identifying the ideal users for priority products."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-neutral-200 bg-white shadow-sm">
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100">
                <Target className="h-5 w-5 text-neutral-900" />
              </div>
              <CardTitle className="text-xl text-neutral-900">Flextract</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Flextract is an AI-powered document extraction tool. Based on
                its current features, the most suitable target users are:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InsightList items={flextractAudience} />
            </CardContent>
          </Card>

          <Card className="border-neutral-200 bg-white shadow-sm">
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100">
                <Users className="h-5 w-5 text-neutral-900" />
              </div>
              <CardTitle className="text-xl text-neutral-900">FlexDok</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                FlexDok is better suited for users who need to create and manage
                documents efficiently:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InsightList items={flexdokAudience} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export function CompetitiveLandscape() {
  const insights = [
    "DamaneSign is the strongest local competitor, but it only competes with FlexSign.",
    "There is almost no strong local competition for Flextract (AI document extraction).",
    "Flex Business has an opportunity to lead in the document intelligence space in Morocco, especially with Flextract.",
    "International tools exist, but local companies often prefer Moroccan solutions due to trust, language, and support.",
  ];

  return (
    <section id="competitive-landscape" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="05"
          title="Competitive Landscape (Local Focus)"
          description="Understanding the local market and competitive positioning."
        />

        <ReportTable>
          <Table>
            <TableHeader>
              <TableHeadRow>
                <TableHeadCell>Company</TableHeadCell>
                <TableHeadCell>Product Type</TableHeadCell>
                <TableHeadCell>Similar to</TableHeadCell>
                <TableHeadCell>Competition Level</TableHeadCell>
                <TableHeadCell>Notes</TableHeadCell>
              </TableHeadRow>
            </TableHeader>
            <TableBody>
              {competitors.map((row) => (
                <TableRow key={row.company} className="border-neutral-200">
                  <TableCell className="px-4 py-3 font-semibold text-neutral-900">
                    {row.company}
                  </TableCell>
                  <TableCell className="px-4 py-3 whitespace-normal text-neutral-600">
                    {row.productType}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-neutral-600">
                    {row.similarTo}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.competitionLevel} />
                  </TableCell>
                  <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-neutral-600">
                    {row.notes}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTable>

        <Card className="mt-8 border-neutral-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-neutral-900">
              <BarChart3 className="h-5 w-5" />
              Key Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InsightList items={insights} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function MarketingSituation() {
  const issues = [
    "The company has almost no active presence on social media (especially LinkedIn).",
    "There is no consistent content or brand messaging.",
    "The website exists but lacks clear positioning and marketing focus.",
    "There is no structured lead generation or visibility strategy.",
  ];

  return (
    <section id="marketing-situation" className="scroll-mt-24 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="06"
          title="Current Marketing Situation"
          description="An honest assessment of Flex Business's current market presence."
        />

        <Card className="mb-6 border-neutral-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-neutral-900">
              <AlertTriangle className="h-5 w-5 text-neutral-700" />
              Flex Business currently has very low marketing presence:
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InsightList items={issues} />
          </CardContent>
        </Card>

        <Card className="border-neutral-900 bg-neutral-900 text-white">
          <CardContent className="pt-6">
            <p className="text-lg font-medium leading-relaxed">
              Conclusion: Flex Business is currently invisible in the market.
              This is both a challenge and an opportunity.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function MarketingStrategy() {
  const actions = [
    "Build brand awareness through consistent content on LinkedIn.",
    "Use targeted advertising to reach decision-makers in relevant industries.",
    "Create educational content that explains the problems the products solve.",
    "Start with clear messaging and simple offers to attract early customers.",
  ];

  return (
    <section id="marketing-strategy" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="07"
          title="Marketing Strategy Recommendations"
          description="A practical roadmap for building visibility and attracting customers."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-neutral-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-neutral-900">
                <Megaphone className="h-5 w-5" />
                Core Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="leading-relaxed text-neutral-700">
              Flex Business should position itself as a modern and reliable
              Moroccan SaaS company that helps businesses save time through smart
              document tools.
            </CardContent>
          </Card>

          <Card className="border-neutral-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-neutral-900">
                <TrendingUp className="h-5 w-5" />
                Recommended Focus
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 leading-relaxed text-neutral-700">
              <div>
                <Badge className="mb-2 bg-neutral-900 text-white hover:bg-neutral-900">
                  Primary
                </Badge>
                <p>
                  <strong>Flextract</strong> — Position it as a fast and simple
                  AI tool for extracting data from identity documents.
                </p>
              </div>
              <div>
                <Badge className="mb-2 bg-neutral-200 text-neutral-800 hover:bg-neutral-200">
                  Secondary
                </Badge>
                <p>
                  <strong>FlexDok</strong> — Position it as an affordable and
                  easy-to-use document automation tool for small businesses and
                  HR teams.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-neutral-200 bg-neutral-50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-neutral-900">Key Strategic Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <InsightList items={actions} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function ChannelStrategy() {
  return (
    <section id="channel-strategy" className="scroll-mt-24 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="08"
          title="Channel Strategy & Social Media Plan"
          description="Prioritized channels for reaching target audiences effectively."
        />

        <ReportTable>
          <Table>
            <TableHeader>
              <TableHeadRow>
                <TableHeadCell>Channel</TableHeadCell>
                <TableHeadCell>Priority</TableHeadCell>
                <TableHeadCell>Reason</TableHeadCell>
                <TableHeadCell>Recommended Activity</TableHeadCell>
              </TableHeadRow>
            </TableHeader>
            <TableBody>
              {channelStrategy.map((row) => (
                <TableRow key={row.channel} className="border-neutral-200">
                  <TableCell className="px-4 py-3 font-semibold text-neutral-900">
                    {row.channel}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <PriorityBadge label={row.priority} />
                  </TableCell>
                  <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-neutral-600">
                    {row.reason}
                  </TableCell>
                  <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-neutral-600">
                    {row.activity}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ReportTable>
      </div>
    </section>
  );
}

export function AboutAuthor() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="09"
          title="Why I'm the Right Fit for This Role"
          description="Background, motivation, and commitment to Flex Business's growth."
        />

        <Card className="border-neutral-200 bg-neutral-50 shadow-sm">
          <CardContent className="space-y-6 pt-6 text-lg leading-relaxed text-neutral-700">
            <p>
              I am currently in training as a Media Buyer and have practical
              experience with Meta Ads, content creation, and digital marketing.
              I also have a background in web development, which helps me
              understand technical products better.
            </p>
            <p>
              I am based in Tangier, motivated, and ready to take full
              ownership of marketing activities. I am not only looking for a job
              — I want to contribute to building a growing Moroccan tech company
              and help Flex Business gain visibility and attract customers.
            </p>
            <p>
              I am confident I can bring structure, consistency, and results to
              the marketing efforts of Flex Business.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function Conclusion() {
  return (
    <section id="conclusion" className="scroll-mt-24 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="10"
          title="Conclusion & Next Steps"
          description="Summary of findings and proposed path forward."
        />

        <Card className="border-neutral-200 bg-white shadow-sm">
          <CardContent className="space-y-6 pt-6 text-lg leading-relaxed text-neutral-700">
            <p>
              Flex Business has developed useful products, but it currently
              lacks visibility and a clear marketing direction. With focused
              efforts on Flextract and FlexDok, combined with consistent
              execution on LinkedIn and paid advertising, the company can
              increase its presence and start attracting customers.
            </p>
            <p>
              I am ready to take responsibility for marketing and work closely
              with the team to achieve real results.
            </p>
            <p>
              I would like to propose joining Flex Business as a Digital
              Marketer. I am open to discussing the role, expectations, and
              terms.
            </p>
            <p className="font-semibold text-neutral-900">
              Thank you for your time and consideration.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 px-8 py-16 text-center text-white shadow-xl sm:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />
          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800">
              <Building2 className="h-7 w-7" />
            </div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Ready to Grow Flex Business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-400">
              Let&apos;s discuss how focused marketing can transform Flex
              Business&apos;s visibility and help attract the right customers.
            </p>
            <a href="mailto:contact@flexbusiness.ma?subject=Marketing%20Opportunity%20Discussion">
              <button
                type="button"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-8 text-base font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
              >
                Let&apos;s Discuss This Opportunity
                <ArrowRight className="h-5 w-5" />
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-neutral-600">
          <Globe className="h-4 w-4 text-neutral-900" />
          <span className="text-sm">
            Marketing Opportunity & Strategy Report — Flex Business
          </span>
        </div>
        <p className="text-sm text-neutral-500">
          Prepared by Abdelali Houmaidi · June 2026
        </p>
      </div>
    </footer>
  );
}
