import { PORTFOLIO_DATA } from '../data/portfolioData';
import ValuationWidget from './ValuationWidget';
import { DollarSign, Briefcase, Code, Globe2, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export default function SkillsSection() {
  const { skillCategories, languages } = PORTFOLIO_DATA;

  const getCategoryIcon = (catName: string) => {
    switch (catName) {
      case 'Finance':
        return <DollarSign className="w-4 h-4 text-neutral-300" />;
      case 'Business':
        return <Briefcase className="w-4 h-4 text-neutral-300" />;
      case 'Technology':
        return <Code className="w-4 h-4 text-neutral-300" />;
      default:
        return <Layers className="w-4 h-4 text-neutral-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Technical & Strategic Toolkit
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills & Competencies
          </h2>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-neutral-800">
                  <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] text-neutral-400 font-mono">
                      Core Domain
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed font-light mb-4">
                  {cat.description}
                </p>

                <div className="space-y-2">
                  {cat.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-neutral-900/40 border border-neutral-800/60"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-xs font-bold text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[10px] text-neutral-400 leading-snug">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Valuation Calculator Interactive Widget */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ValuationWidget />
        </motion.div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-2xl bg-neutral-950/60 border border-neutral-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Languages
                </h3>
                <p className="text-[11px] text-neutral-400">
                  Global communication proficiency for international commerce
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase text-neutral-400 bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800">
              Multilingual Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{lang.name}</span>
                  <span className="text-[10px] font-mono text-neutral-300 font-semibold bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                    {lang.proficiency}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                  <div
                    className="h-full bg-neutral-300 rounded-full"
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
