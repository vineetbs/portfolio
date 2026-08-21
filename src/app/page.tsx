import Contact from "@/components/Contact";
import Footer from "@/components/footer";
import HeroParallax from "@/components/hero-parallax";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import SectionHeader from "@/components/section-header";
import SkillsGrid from "@/components/skills-grid";
import TypewriterText from "@/components/typewriter-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { ArrowDown, Code2, Cpu, ExternalLink, Layers, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10 sm:space-y-12">
      {/* Mobile / tablet hero — hidden on desktop where sidebar shows intro */}
      <section id="hero" className="lg:hidden">
        <HeroParallax>
          <div className="w-full space-y-5">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl font-bold tracking-tight sm:text-4xl font-heading"
              yOffset={8}
              text={`Hey, I'm ${DATA.name.split(" ")[0]}.`}
            />
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <p className="text-base sm:text-lg text-muted-foreground">
                <TypewriterText />
              </p>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                I build full-stack applications across NestJS backends and
                React frontends. Currently working as a Software Development
                Engineer at{" "}
                <Link
                  href="https://stackmentalist.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-primary transition-colors font-medium"
                >
                  StackMentalist Ventures
                </Link>
                , shipping features for client projects with TypeScript,
                PostgreSQL, and React Native.
              </p>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
                <span className="inline-flex items-center rounded-full border border-border/60 bg-muted/40 px-2.5 py-0.5 text-xs text-foreground font-medium">
                  SDE at StackMentalist
                </span>
                <span className="hidden sm:inline text-border">|</span>
                <Link
                  href={`mailto:${DATA.contact.email}`}
                  className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4 break-all sm:break-normal font-mono"
                >
                  {DATA.contact.email}
                </Link>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="sm" className="rounded-full gap-2">
                  <Link href="#projects">
                    <ArrowDown className="size-3.5" />
                    View Projects
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-2 glass"
                >
                  <Link href="#contact">
                    <Mail className="size-3.5" />
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </BlurFade>
          </div>
        </HeroParallax>
      </section>

      <div className="section-divider lg:hidden" />

      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <SectionHeader number="01" title="About" className="mb-2" />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert leading-relaxed">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      <div className="section-divider" />

      <section id="now">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <SectionHeader
            number="02"
            title="Now"
            subtitle="What I'm currently working on and exploring."
            className="mb-3"
          />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="glass rounded-xl p-4 sm:p-5 space-y-3.5 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm font-semibold text-foreground">
                  Software Development Engineer{" "}
                  <span className="font-normal text-muted-foreground">at</span>{" "}
                  <Link
                    href="https://stackmentalist.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors underline underline-offset-4 decoration-muted-foreground/40 font-medium inline-flex items-center gap-1"
                  >
                    StackMentalist Ventures
                    <ExternalLink className="size-3 text-muted-foreground inline" />
                  </Link>
                </h3>
                <p className="text-xs font-mono text-muted-foreground">
                  Full-Stack & Backend Systems
                </p>
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-muted-foreground sm:text-right shrink-0">
                Sep 2025 – Present · Pune
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5 shrink-0">&#8227;</span>
                <span className="leading-relaxed">
                  Building backend services and REST APIs with <span className="text-foreground font-medium">NestJS, PostgreSQL, MongoDB, and Redis</span>, including asynchronous background queue processing with <span className="text-foreground font-medium">BullMQ</span>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5 shrink-0">&#8227;</span>
                <span className="leading-relaxed">
                  Shipping full-stack features in <span className="text-foreground font-medium">React and Next.js</span>, and developing cross-platform mobile functionality with <span className="text-foreground font-medium">React Native</span>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5 shrink-0">&#8227;</span>
                <span className="leading-relaxed">
                  Mentoring incoming engineers through technical pair programming, code reviews, and clean architecture standards.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {[
                "NestJS",
                "TypeScript",
                "PostgreSQL",
                "Redis",
                "BullMQ",
                "React",
                "React Native",
                "MongoDB",
              ].map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="text-[10px] font-mono px-2 py-0.5"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </BlurFade>
      </section>

      <div className="section-divider" />

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <SectionHeader number="03" title="Experience" />
          </BlurFade>
          <div className="relative ml-4 sm:ml-5 border-l-2 border-primary/20 pl-4 sm:pl-6 space-y-6">
            {DATA.work.map((work, id) => (
              <BlurFade
                key={work.company}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <div className="relative">
                  <div className="absolute -left-[23px] sm:-left-[33px] top-1 size-3 sm:size-4 rounded-full border-2 border-primary bg-background" />
                  <ResumeCard
                    logoUrl={work.logoUrl}
                    altText={work.company}
                    title={work.company}
                    subtitle={work.title}
                    href={work.href}
                    badges={work.badges}
                    period={`${work.start} - ${work.end ?? "Present"}`}
                    highlights={work.highlights}
                  />
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <SectionHeader number="04" title="Education" titleClassName="font-semibold" />
          </BlurFade>
          <div className="relative ml-4 sm:ml-5 border-l-2 border-primary/20 pl-4 sm:pl-6 space-y-6">
            {DATA.education.map((education, id) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 14 + id * 0.05}
              >
                <div className="relative">
                  <div className="absolute -left-[23px] sm:-left-[33px] top-1 size-3 sm:size-4 rounded-full border-2 border-primary bg-background" />
                  <ResumeCard
                    logoUrl={education.logoUrl}
                    altText={education.school}
                    title={education.school}
                    subtitle={education.degree}
                    period={`${education.start} - ${education.end}`}
                  />
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 15}>
            <SectionHeader number="05" title="Skills" />
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <SkillsGrid />
          </BlurFade>
        </div>
      </section>

      <div className="section-divider" />

      <section id="projects">
        <div className="space-y-6 w-full">
          <BlurFade delay={BLUR_FADE_DELAY * 17}>
            <SectionHeader
              number="06"
              title="Projects"
              subtitle="Things I've built recently. Each one taught me something new."
            />
          </BlurFade>

          {DATA.projects.length > 0 && (
            <BlurFade delay={BLUR_FADE_DELAY * 18}>
              <ProjectCard
                href={DATA.projects[0].href}
                title={DATA.projects[0].title}
                description={DATA.projects[0].description}
                dates={DATA.projects[0].dates}
                tags={DATA.projects[0].technologies}
                image={DATA.projects[0].image}
                video={DATA.projects[0].video}
                links={DATA.projects[0].links}
                featured
              />
            </BlurFade>
          )}

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {DATA.projects.slice(1).map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 19 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <BlurFade delay={BLUR_FADE_DELAY * 20}>
        <Contact />
      </BlurFade>

      <div className="section-divider" />

      <BlurFade delay={BLUR_FADE_DELAY * 21}>
        <Footer />
      </BlurFade>

      <div className="h-16 lg:h-8" />
    </main>
  );
}
