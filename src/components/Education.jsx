import { Calendar, GraduationCap, School } from 'lucide-react';
import { educationList } from '../data/profile';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic progression leading to my final-year Bachelor of Computer Applications
            degree.
          </p>
        </Reveal>

        <div className="relative mt-10 space-y-5 before:absolute before:bottom-6 before:left-6 before:top-6 before:hidden before:w-0.5 before:bg-slate-200 sm:before:block">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 70}>
              <div className="relative sm:pl-16">
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className={`absolute left-3.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-4 border-slate-50 sm:flex ${
                    edu.highlight ? 'bg-indigo-600 ring-4 ring-indigo-100' : 'bg-slate-400'
                  }`}
                />

                <div
                  className={`bento-card-interactive p-6 sm:p-7 ${
                    edu.highlight ? 'border-indigo-200/80 bg-gradient-to-br from-white to-indigo-50/30' : ''
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          edu.highlight
                            ? 'bg-indigo-600 text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {edu.highlight ? (
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <School className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-600">
                          {edu.institution}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <Calendar className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                          <span>{edu.period}</span>
                        </p>
                      </div>
                    </div>

                    <div className="self-start rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-left sm:self-center sm:text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {edu.metricLabel}
                      </p>
                      <p
                        className={`mt-0.5 font-display text-base font-bold ${
                          edu.highlight ? 'text-indigo-600' : 'text-slate-900'
                        }`}
                      >
                        {edu.metricValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
