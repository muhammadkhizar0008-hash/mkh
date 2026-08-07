import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Award, Zap, Trophy, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function HonorsSection() {
  const { honors } = PORTFOLIO_DATA;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-4 h-4 text-neutral-300" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-neutral-300" />;
      default:
        return <Trophy className="w-4 h-4 text-neutral-300" />;
    }
  };

  return (
    <section id="honors" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Distinctions & Awards
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Honors & Recognition
          </h2>
        </div>

        {/* Honors Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {honors.map((honor, idx) => (
            <motion.div
              key={honor.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 shrink-0">
                    {getIcon(honor.iconName)}
                  </div>
                  <span className="text-[10px] font-mono uppercase text-neutral-300 bg-neutral-900 px-2.5 py-0.5 rounded border border-neutral-800">
                    {honor.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                  {honor.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light mb-4">
                  {honor.description}
                </p>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span>Issued by: <strong className="text-white font-sans">{honor.issuer}</strong></span>
                <span className="text-neutral-500">{honor.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
