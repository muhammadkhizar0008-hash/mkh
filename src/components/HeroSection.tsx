import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, Linkedin, Mail, ArrowUpRight, ShieldCheck, TrendingUp, Sparkles, Building2, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="relative min-h-[85vh] pt-32 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto space-y-8">
          
          {/* Minimalist Top Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
            <span className="font-mono tracking-wider uppercase text-[11px] text-white">Queen’s Commerce ’30</span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">Smith School of Business</span>
          </motion.div>

          {/* Name & Title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-none">
              {personal.name}
            </h1>
            
            <p className="text-base sm:text-xl font-medium tracking-tight text-neutral-400">
              {personal.title}
            </p>
          </motion.div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {personal.bio}
          </motion.p>

          {/* Action CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={onOpenResume}
              className="px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors duration-200 flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </button>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-medium text-xs transition-colors duration-200 flex items-center gap-2"
            >
              <Linkedin className="w-3.5 h-3.5 text-neutral-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-medium text-xs transition-colors duration-200 flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </motion.div>

          {/* Minimalist Overview Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-neutral-800/60"
          >
            <div className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold tracking-wider block mb-1">ACADEMIC</span>
              <h3 className="text-base font-bold text-white tracking-tight">Queen’s Commerce ’30</h3>
              <p className="text-xs text-neutral-400 mt-1 font-light">Smith School of Business</p>
            </div>

            <div className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold tracking-wider block mb-1">VENTURE</span>
              <h3 className="text-base font-bold text-white tracking-tight">Founder & CEO @ VYRONEX</h3>
              <p className="text-xs text-neutral-400 mt-1 font-light">Digital Experience Venture</p>
            </div>

            <div className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold tracking-wider block mb-1">FOCUS</span>
              <h3 className="text-base font-bold text-white tracking-tight">Finance & Entrepreneurship</h3>
              <p className="text-xs text-neutral-400 mt-1 font-light">Valuation & Advisory Track</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
