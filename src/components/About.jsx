import { Briefcase, FolderGit2, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';

const iconMap = {
  GraduationCap,
  Briefcase,
  FolderGit2,
  MapPin,
};

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Profile Overview</span>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7" delay={60}>
            <div className="bento-card h-full p-7 sm:p-9">
              <div className="space-y-4 text-base leading-relaxed text-slate-600">
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'font-medium text-slate-800' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  Career Objective
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {profile.intro}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Small Info Cards in a 2x2 Bento Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {profile.aboutHighlights.map((item, index) => {
              const Icon = iconMap[item.iconName] || Briefcase;
              return (
                <Reveal key={item.label} delay={100 + index * 60}>
                  <div className="bento-card-interactive flex h-full flex-col justify-between p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="mt-5">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {item.label}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">{item.sublabel}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
