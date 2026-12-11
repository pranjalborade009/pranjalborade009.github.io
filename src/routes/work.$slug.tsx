import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/Contact";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    const project = loaderData?.project;
    const title = project ? `${project.title} — ${project.subtitle} | Pranjal Vishal Borade` : "Case study";
    const description = project?.summary ?? "Project case study by Pranjal Vishal Borade.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/work/${params.slug}` }],
    };
  },
  component: CaseStudy,
});

function Block({ number, label, children }: { number: string; label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-border py-10 md:grid-cols-[0.5fr_1.5fr] md:gap-10">
      <p className="font-mono-meta text-[0.6rem] text-primary">
        {number} / {label}
      </p>
      <div className="max-w-2xl text-sm leading-relaxed text-foreground/85 sm:text-base">{children}</div>
    </Reveal>
  );
}

function CaseStudy() {
  const { project } = Route.useLoaderData();

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav standalone />
      <main className="mx-auto max-w-5xl px-5 pt-32 pb-24 sm:px-8">
        <Link to="/" className="link-underline font-mono-meta inline-flex items-center gap-2 text-[0.6rem] text-muted-foreground">
          <ArrowLeft className="h-3 w-3" aria-hidden />
          All work
        </Link>

        <p className="font-mono-meta mt-10 text-[0.62rem] text-primary">
          {project.index} / {project.type}
          {project.date ? ` · ${project.date}` : ""}
        </p>
        <h1 className="font-display mt-4 text-4xl leading-[1.05] tracking-tight sm:text-6xl">
          {project.title}
          <span className="block text-muted-foreground">{project.subtitle}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">{project.summary}</p>

        <div className="mt-16">
          {[
            ["Overview", project.overview],
            ["Problem", project.problem],
            ["Approach", project.approach?.length ? (
              <ul className="space-y-3">
                {project.approach.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                    {x}
                  </li>
                ))}
              </ul>
            ) : null],
            ["My role", project.role ? (
              <>
                <p>{project.role}</p>
                {project.contribution ? (
                  <ul className="mt-4 space-y-3">
                    {project.contribution.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                        {x}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            ) : null],
            [project.collaborative ? "Frontend technology" : "Technology", project.tech.length ? (
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-border px-3 py-1 font-mono-meta text-[0.56rem] text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null],
            [project.collaborative ? "Project features" : "Key features", project.features?.length ? (
              <ul className="space-y-3">
                {project.features.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                    {x}
                  </li>
                ))}
              </ul>
            ) : null],
            ["Challenges", project.challenges],
            ["What I learned", project.learned?.length ? (
              <ul className="space-y-3">
                {project.learned.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                    {x}
                  </li>
                ))}
              </ul>
            ) : null],
            ["Result", project.result],
          ]
            .filter(([, content]) => content)
            .map(([label, content], i) => (
              <Block key={label as string} number={String(i + 1).padStart(2, "0")} label={label as string}>
                {content}
              </Block>
            ))}
        </div>

        <Link
          to="/"
          hash="work"
          className="mt-12 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-mono-meta text-[0.62rem] transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Back to selected work
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}