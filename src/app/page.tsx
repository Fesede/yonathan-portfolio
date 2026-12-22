import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import PortfolioView from '@/components/PortfolioView';
import ContactForm from '@/components/ContactForm';
import type { ProjectItem } from '@/components/PortfolioGrid';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 10;

export default async function HomePage() {
  const rows = await prisma.project.findMany({
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: PAGE_SIZE + 1,
  });

  const hasMore = rows.length > PAGE_SIZE;
  const sliced = hasMore ? rows.slice(0, PAGE_SIZE) : rows;
  const nextCursor = hasMore ? sliced[sliced.length - 1]?.id ?? null : null;

  const initialProjects: ProjectItem[] = sliced.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    description: p.description,
    mediaUrl: p.mediaUrl,
    mediaType: p.mediaType,
    posterUrl: p.posterUrl,
  }));

  return (
    <div className="min-h-screen bg-[#fff3e6] text-[#381932]">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16">
        {/* Hero */}
        <section
          id="home"
          className="grid items-center gap-10 pt-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-4 inline-block rounded-full border border-[#381932]/25 bg-[#381932] px-3.5 py-1 text-xs font-medium text-[#fff3e6]">
              Available for Freelance & Brand Projects
            </span>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[#381932] sm:text-5xl">
              Turning raw moments into clean, reliable visual stories.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#381932]/80 sm:text-lg">
              I’m <strong className="text-[#381932]">Yonathan Zeleke</strong> — a
              photographer, videographer, and video editor with 3+ years of
              experience and 300+ videos produced. Combining camera work, editing
              in Premiere Pro and DaVinci Resolve, and Photoshop, I deliver sharp
              visual content end to end.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-lg bg-[#381932] px-6 py-2.5 text-sm font-semibold text-[#fff3e6] hover:bg-[#381932]/90 transition"
              >
                Watch Reels & Work
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-[#381932] bg-[#fff3e6] px-6 py-2.5 text-sm font-semibold text-[#381932] hover:bg-[#381932] hover:text-[#fff3e6] transition"
              >
                Get in Touch
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#381932]/20 pt-8">
              <div>
                <p className="text-2xl font-bold text-[#381932]">3+</p>
                <p className="text-xs text-[#381932]/75">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#381932]">300+</p>
                <p className="text-xs text-[#381932]/75">Videos Produced</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#381932]">End-to-End</p>
                <p className="text-xs text-[#381932]/75">Shoot, Edit & Grade</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative mx-auto max-w-sm overflow-hidden rounded-2xl border-2 border-[#381932]/25 bg-[#381932] shadow-xl transition-all duration-300 hover:border-[#381932]">
              <img
                src="/images/DSC04693.jpg"
                alt="Yonathan Zeleke portrait"
                className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover-reveal overlay matching the clip */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#381932]/85 px-6 text-center text-[#fff3e6] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <h2 className="text-2xl font-bold tracking-tight">
                  Yonathan Zeleke
                </h2>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fff3e6]/85">
                  Photographer · Videographer · Editor
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About & Skills */}
        <section id="about" className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#381932]/20 bg-[#381932] p-8 text-[#fff3e6]">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#fff3e6]/75">
              About Me
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              From Initial Framing to Final Polish
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#fff3e6]/85">
              With over 3 years of experience in photography, videography, and
              video editing—and more than 300 videos delivered—I handle
              end-to-end visual work from initial framing to final polish. Using
              camera capture, editing and color grading in Premiere Pro and
              DaVinci Resolve, and retouching in Photoshop, I help brands and
              clients communicate clearly with visuals that hold attention.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-[#381932]/20 bg-[#381932] p-5 text-[#fff3e6] transition hover:border-[#381932]">
              <h3 className="font-semibold">Photography & Videography</h3>
              <p className="mt-1 text-xs text-[#fff3e6]/80">
                On-location camera capture, lighting, framing, and visual direction.
              </p>
            </div>
            <div className="rounded-xl border border-[#381932]/20 bg-[#381932] p-5 text-[#fff3e6] transition hover:border-[#381932]">
              <h3 className="font-semibold">Video Editing & Color Grading</h3>
              <p className="mt-1 text-xs text-[#fff3e6]/80">
                Premiere Pro & DaVinci Resolve — pacing, audio sync, and color.
              </p>
            </div>
            <div className="rounded-xl border border-[#381932]/20 bg-[#381932] p-5 text-[#fff3e6] transition hover:border-[#381932]">
              <h3 className="font-semibold">Photo Editing & Retouching</h3>
              <p className="mt-1 text-xs text-[#fff3e6]/80">
                Photoshop — clean retouching, tone balance, and final delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Portfolio (Reel Feed + Grid View) */}
        <section id="work" className="space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#381932]/75">
              Portfolio
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#381932] sm:text-3xl">
              Selected Reels & Photography
            </h2>
            <p className="mt-1 text-sm text-[#381932]/80">
              Scroll up and down inside the Reel Feed to autoplay each video in place, or switch to Grid View.
            </p>
          </div>

          <PortfolioView
            initialProjects={initialProjects}
            initialCursor={nextCursor}
            initialHasMore={hasMore}
          />
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="grid gap-10 rounded-2xl border border-[#381932]/25 bg-[#381932] p-8 text-[#fff3e6] md:grid-cols-2 md:p-10"
        >
          <div className="space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#fff3e6]/75">
                Get in Touch
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                Have a project in mind?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#fff3e6]/85">
                Whether you need photography, videography, video editing, or
                Photoshop retouching, I’m ready to help bring your vision to
                life. Reach out with a few details about your shoot or timeline,
                and I’ll get back to you promptly.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href="mailto:Yonathanzeleke508@gmail.com"
                className="flex items-center justify-between rounded-xl border border-[#fff3e6]/25 bg-[#fff3e6] px-4 py-3 text-sm text-[#381932] transition hover:bg-[#fff3e6]/90"
              >
                <div>
                  <span className="block text-[11px] text-[#381932]/70">Email</span>
                  <strong>Yonathanzeleke508@gmail.com</strong>
                </div>
                <span>→</span>
              </a>

              <a
                href="tel:0994210267"
                className="flex items-center justify-between rounded-xl border border-[#fff3e6]/25 bg-[#fff3e6] px-4 py-3 text-sm text-[#381932] transition hover:bg-[#fff3e6]/90"
              >
                <div>
                  <span className="block text-[11px] text-[#381932]/70">Phone</span>
                  <strong>0994210267</strong>
                </div>
                <span>→</span>
              </a>
            </div>
          </div>

          <ContactForm />
        </section>
      </main>

      <footer className="border-t border-[#381932]/20 py-8 text-center text-xs text-[#381932]/75">
        © 2026 Yonathan Zeleke. All rights reserved.
      </footer>
    </div>
  );
}