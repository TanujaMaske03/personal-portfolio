import {
  Code2,
  Database,
  Layout,
  Palette,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import Reveal from './Reveal';

const iconMap = {
  Layout,
  Palette,
  Server,
  Database,
  Code2,
  Wrench,
  Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="section-eyebrow">Technical Stack</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies, frameworks, databases, and developer tools I work with across frontend
            and backend web development.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <Reveal key={category.id} className={category.span} delay={idx * 45}>
                <div className="bento-card-interactive flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${category.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {category.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
