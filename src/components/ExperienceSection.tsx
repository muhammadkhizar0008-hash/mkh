import { PORTFOLIO_DATA, ExperienceItem } from '../data/portfolioData';
import { ExternalLink, CheckCircle2, Calendar, MapPin, Building2, Briefcase, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function ExperienceSection() {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Leadership & Venture Track
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-6 relative">
          
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-4 top-6 bottom-6 w-[1px] bg-neutral-800" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-0 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute left-4 top-7 -translate-x-1/2 w-2 h-2 rounded-full bg-neutral-400 z-10" />

              {/* Minimal Card */}
              <div className="p-6 sm:p-7 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 space-y-4">
                
                {/* Top Card Row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <span className="text-sm text-neutral-500">@</span>
                      <span className="text-sm font-semibold text-neutral-300">
                        {exp.organization}
                      </span>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-white transition-colors ml-1"
                        >
                          <span>Website</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-neutral-900 text-neutral-300 border border-neutral-800">
                      {exp.type}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-neutral-500" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                      Key Operations
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2 text-xs text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Accomplishments */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                      Key Impact
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {exp.achievements.map((ach, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2 text-xs text-neutral-200 bg-neutral-900/50 p-2 rounded-lg border border-neutral-800/50">
                          <Award className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills Tags */}
                <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] uppercase font-mono text-neutral-500 font-semibold mr-1">Skills:</span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-300 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {exp.highlightBadge && (
                    <span className="text-[10px] font-mono font-semibold uppercase text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                      {exp.highlightBadge}
                    </span>
                  )}
                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
