import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  User,
} from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-96 max-w-5xl rounded-full bg-gradient-to-r from-indigo-100/60 via-blue-50/60 to-violet-100/50 blur-3xl"
      />

      <div className="section-container">
        {/* Bento Grid Hero Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Intro Card (Left 8 cols) */}
          <div className="bento-card relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-8">
            <div>
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span>{profile.availability}</span>
              </div>

              {/* Main Heading */}
              <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                  {profile.fullName}
                </span>
              </h1>

              {/* Professional Title */}
              <p className="mt-3 font-display text-lg font-semibold text-slate-800 sm:text-xl">
                {profile.title}
              </p>

              {/* Short Description */}
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {profile.heroDescription}
              </p>

              {/* Intro summary */}
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500">
                Final-year BCA student at {profile.college}, focused on building clean,
                responsive, and database-driven full-stack applications.
              </p>
            </div>

            {/* CTAs & Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tanuja Maske GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tanuja Maske LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Bento Stack (4 cols) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {/* Profile Photo Placeholder Card */}
            <div className="bento-card flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 p-6 text-center">
              <div
                className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50 to-slate-100 shadow-inner"
                role="img"
                aria-label="Profile portrait placeholder for Tanuja Gurudatt Maske"
              >
                <div className="flex flex-col items-center gap-1.5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80">
                    <User className="h-8 w-8 text-indigo-600" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500">
                    {profile.initials} • Photo
                  </span>
                </div>
              </div>
              <p className="mt-4 font-display text-base font-bold text-slate-900">
                {profile.fullName}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            {/* Quick Bento Highlights Card */}
            <div className="bento-card flex flex-col justify-between bg-slate-900 p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Developer Snapshot
                </span>
                <Code2 className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">BCA Final Year (2027)</p>
                    <p className="text-xs text-slate-300">ADCET, Ashta</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                  <Briefcase
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">Web Development Intern</p>
                    <p className="text-xs text-slate-300">Softspera Technology Pvt. Ltd.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bento Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bento-card-interactive flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Core Stack
              </p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">
                React, Node.js, PHP, Laravel
              </p>
            </div>
            <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-700">
              Full Stack
            </span>
          </div>

          <div className="bento-card-interactive flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Databases
              </p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">
                MySQL &amp; MongoDB Atlas
              </p>
            </div>
            <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700">
              SQL / NoSQL
            </span>
          </div>

          <div className="bento-card-interactive flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Portfolio Projects
              </p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">
                4 Academic &amp; Internship Builds
              </p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700">
              Verified
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
