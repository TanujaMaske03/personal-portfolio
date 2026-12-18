import { Award, Calendar, Eye } from 'lucide-react';
import { certificates } from '../data/certificates';
import Reveal from './Reveal';

export default function Certifications({ onSelectCertificate }) {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Credentials &amp; Participation</span>
          <h2 className="section-title">Certifications &amp; Achievements</h2>
          <p className="section-subtitle">
            Verified internship completion, technical coursework, job simulations, and academic
            competition certificates. Click any certificate to open a larger preview.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => (
            <Reveal key={cert.id} delay={(idx % 3) * 50}>
              <article className="bento-card-interactive group flex h-full flex-col overflow-hidden">
                {/* Thumbnail Button */}
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  aria-label={`Preview ${cert.title}`}
                  className="relative aspect-[10/7] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all duration-300 group-hover:bg-slate-900/35 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 shadow-md">
                      <Eye className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      <span>Preview Certificate</span>
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-lg border border-white/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 backdrop-blur-sm">
                    {cert.category}
                  </span>
                </button>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-slate-900">
                      {cert.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                      <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </p>
                    {cert.details && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">{cert.details}</p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    {cert.date ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{cert.date}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Issued Certificate</span>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectCertificate(cert)}
                      className="text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700 focus:outline-none focus-visible:underline"
                    >
                      View
                    </button>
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
