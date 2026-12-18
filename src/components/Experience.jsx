import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Eye,
  MapPin,
} from 'lucide-react';
import { experience } from '../data/profile';
import { certificates } from '../data/certificates';
import Reveal from './Reveal';

export default function Experience({ onSelectCertificate }) {
  const internship = experience[0];
  const internshipCert = certificates.find((c) => c.id === internship.certificateId);

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Industry Exposure</span>
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on full-stack application development in an offline industry internship.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Main Experience Card */}
          <Reveal className="lg:col-span-8" delay={60}>
            <div className="bento-card h-full p-7 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
                    <Briefcase className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {internship.role}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      <span>{internship.company}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {internship.totalDuration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                    Mode: {internship.mode}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>{internship.duration}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>{internship.location}</span>
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {internship.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key Responsibilities &amp; Contributions
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {internship.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Internship Certificate Preview Card */}
          <Reveal className="lg:col-span-4" delay={120}>
            <div className="bento-card-interactive flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Internship Credential
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    2026
                  </span>
                </div>

                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  Completion Certificate
                </h3>

                {internshipCert && (
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(internshipCert)}
                    className="group mt-4 block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                  >
                    <img
                      src={internshipCert.image}
                      alt={`${internshipCert.title} preview`}
                      loading="lazy"
                      className="aspect-[10/7] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                )}

                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  {internship.company} • {internship.duration}
                </p>
              </div>

              {internshipCert && (
                <button
                  type="button"
                  onClick={() => onSelectCertificate(internshipCert)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
