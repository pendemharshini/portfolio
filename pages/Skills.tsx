import React from 'react';
import { SKILLS } from '../constants';
import { Code, Terminal, Cpu, Database, Globe, Layers } from 'lucide-react';
import { motion } from 'motion/react';

const Skills: React.FC = () => {
  const categories = [
    { 
      name: 'Language', 
      icon: Code, 
      color: 'text-blue-500', 
      bg: 'bg-blue-50/50',
      borderColor: 'border-blue-100',
      description: 'The foundation of my technical communication.'
    },
    { 
      name: 'Framework', 
      icon: Layers, 
      color: 'text-purple-500', 
      bg: 'bg-purple-50/50',
      borderColor: 'border-purple-100',
      description: 'Tools that power my development workflow.'
    },
    { 
      name: 'Technology', 
      icon: Cpu, 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-50/50',
      borderColor: 'border-emerald-100',
      description: 'Core domains of my technical expertise.'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] overflow-hidden selection:bg-brand-500/10">
      {/* Immersive Background */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-gradient-to-bl from-blue-50/40 via-indigo-50/20 to-transparent rounded-full blur-[120px] -mr-40 -mt-40"></div>
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-emerald-50/30 via-slate-50/20 to-transparent rounded-full blur-[100px] -ml-20 -mb-20"></div>
          
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          
          {/* Grainy Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02]"></div>
      </div>

      <div className="relative pt-32 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-8 leading-[1.1]">
                Technical <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-600">Arsenal</span> & Expertise.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed font-light max-w-2xl mx-auto">
                A curated collection of languages, frameworks, and technologies I've mastered to build intelligent systems.
            </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {categories.map((category) => (
            <motion.div 
              key={category.name}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card Decoration */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200`}></div>
              
              <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-5 mb-8">
                  <div className={`w-14 h-14 rounded-2xl ${category.bg} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                    <category.icon className={`w-7 h-7 ${category.color}`} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{category.name}s</h2>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-0.5">{category.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {SKILLS.filter(skill => skill.category === category.name).map((skill, idx) => (
                    <motion.span 
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-default flex items-center gap-2
                        ${category.bg} ${category.color} border-transparent hover:border-current hover:shadow-lg hover:shadow-current/5`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${category.color.replace('text', 'bg')} opacity-40`}></div>
                      {skill.name}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-6 right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none">
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Info Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Always Learning.</h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                The AI landscape evolves daily. I dedicate time each week to exploring new research papers, testing emerging frameworks, and refining my existing stack.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-center min-w-[140px]">
                <div className="text-3xl font-bold text-brand-400 mb-1">20+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Tools Used</div>
              </div>
              <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-center min-w-[140px]">
                <div className="text-3xl font-bold text-indigo-400 mb-1">100%</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Committed</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;

