import { Award, ExternalLink, Eye, Github } from 'lucide-react';
import { projects } from '../data/projects';
import Reveal from './Reveal';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Academic and internship web applications built with responsive interfaces, backend
            logic, and relational or NoSQL databases.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article
                className={`bento-card-interactive flex h-full flex-col overflow-hidden ${
                  project.isInternshipProject ? 'ring-1 ring-indigo-500/20' : ''
                }`}
              >
                {/* Project Preview Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />

                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-900/85 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
                      PROJECT {project.number}
                    </span>
                    <span className="rounded-lg border border-white/60 bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {project.isInternshipProject && (
                    <div className="absolute right-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Independently Developed</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    {project.highlightNote && (
                      <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3.5 py-2.5 text-xs font-medium text-indigo-800">
                        {project.highlightNote}
                      </div>
                    )}

                    {/* Technology Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="GitHub repository URL not linked yet"
                        aria-label={`${project.shortTitle} GitHub link not added yet`}
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub (Pending)</span>
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Live demo URL not deployed yet"
                        aria-label={`${project.shortTitle} live demo not deployed yet`}
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo (N/A)</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
