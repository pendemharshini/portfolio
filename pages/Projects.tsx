import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Layers, Database, Cloud, Code2, ExternalLink, X, CheckCircle2, ChevronRight, Terminal } from 'lucide-react';
import { ProjectDetail } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  return (
    <div className="min-h-screen">
      
      {/* Header with Background */}
      <div className="relative bg-slate-900 py-32 overflow-hidden">
        <div className="absolute inset-0">
             <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950"></div>
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
             <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight">
                Building the <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-indigo-400 to-brand-500">Intelligent</span> Future.
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
                A showcase of production-grade AI applications, autonomous agents, and scalable LLM infrastructure.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-24 relative z-20">
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-12 mb-24">
          {PROJECTS.map((project, index) => (
            <div key={project.id} className="group bg-white rounded-3xl p-2 shadow-2xl shadow-slate-200/50 ring-1 ring-slate-200 hover:ring-brand-500 hover:shadow-brand-500/20 hover:scale-[1.01] transition-all duration-500">
              <div className="flex flex-col lg:flex-row h-full rounded-2xl overflow-hidden bg-slate-50">
                  
                  {/* Visual Side with Image */}
                  <div className="lg:w-2/5 relative overflow-hidden min-h-[300px] lg:min-h-0">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors duration-500"></div>
                      
                      {/* Stylized Number - Made subtle */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-[10rem] font-bold text-white/10 select-none font-display mix-blend-overlay">{index + 1}</span>
                      </div>
                      
                      {/* Project Tag */}
                      <div className="absolute top-6 right-6">
                           <div className="h-12 w-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg">
                                <Code2 className="h-6 w-6 text-slate-900" />
                           </div>
                      </div>

                      <div className="absolute bottom-6 left-6">
                          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md shadow-sm border border-slate-100
                             ${project.level === 'Enterprise' ? 'text-purple-600' : 'text-brand-600'}
                          `}>
                              {project.level}
                          </span>
                      </div>
                  </div>

                  {/* Content Side */}
                  <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-center bg-white relative">
                      <div className="absolute top-0 right-0 p-32 bg-slate-50 rounded-bl-full -mr-16 -mt-16 opacity-50 pointer-events-none transition-opacity group-hover:opacity-70"></div>
                      
                      <div className="relative z-10">
                        <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-brand-600 transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed mb-8 border-l-4 border-slate-100 pl-4 group-hover:border-brand-200 transition-colors">
                            {project.description}
                        </p>
                        
                        {/* Skills Section */}
                        <div className="mb-6">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Key Concepts</p>
                            <div className="flex flex-wrap gap-2">
                                {project.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-100 group-hover:border-brand-100 group-hover:bg-brand-50/50 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Frameworks Section */}
                        <div className="mb-8">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Frameworks & Tools</p>
                            <div className="flex flex-wrap gap-2">
                                {project.frameworks.map(fw => (
                                    <span key={fw} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-semibold text-slate-600 shadow-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                        {fw}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center text-brand-600 font-bold hover:text-brand-700 transition-colors group/btn"
                        >
                            View Use Case Details 
                            <span className="ml-2 w-6 h-6 rounded-full bg-brand-50 flex items-center justify-center group-hover/btn:bg-brand-100 transition-colors">
                                <ExternalLink className="h-3 w-3" />
                            </span>
                        </button>
                      </div>
                  </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="relative rounded-[2.5rem] bg-slate-900 p-12 md:p-20 overflow-hidden text-center">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-500/20 rounded-full blur-[100px] -mt-40"></div>
            
            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">The Applied AI Stack</h2>
                <p className="text-slate-400 mb-16 max-w-2xl mx-auto text-lg">
                    I specialize in a modern, production-ready stack designed for high-performance AI applications.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-500 group-hover:border-brand-400 transition-all duration-300 hover:scale-110">
                            <Code2 className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-white font-semibold">Python Modern</span>
                    </div>
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-all duration-300 hover:scale-110">
                            <Layers className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-white font-semibold">LLM APIs</span>
                    </div>
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-purple-500 group-hover:border-purple-400 transition-all duration-300 hover:scale-110">
                            <Database className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-white font-semibold">Vector DBs</span>
                    </div>
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-400 transition-all duration-300 hover:scale-110">
                            <Cloud className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-white font-semibold">Cloud Deploy</span>
                    </div>
                </div>
            </div>
        </div>

      </div>

      {/* Detail Modal */}
      {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
              {/* Backdrop */}
              <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={() => setSelectedProject(null)}
              ></div>

              {/* Modal Content */}
              <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up">
                  
                  {/* Modal Header */}
                  <div className="relative h-48 sm:h-64">
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                      <div className="absolute top-4 right-4 z-10">
                          <button 
                            onClick={() => setSelectedProject(null)}
                            className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-slate-900 transition-all"
                          >
                              <X className="w-5 h-5" />
                          </button>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6">
                          <span className="inline-block px-3 py-1 mb-3 rounded-full bg-brand-500 text-white text-xs font-bold uppercase tracking-wide">
                              {selectedProject.level} Project
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                              {selectedProject.title}
                          </h2>
                      </div>
                  </div>

                  {/* Modal Body */}
                  <div className="p-8 overflow-y-auto">
                      
                      {/* Use Case Description */}
                      <div className="mb-8">
                          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                              <Terminal className="w-4 h-4 text-brand-500" /> The Problem & Solution
                          </h3>
                          <p className="text-slate-600 text-lg leading-relaxed">
                              {selectedProject.useCase}
                          </p>
                      </div>

                      <div className="w-full h-px bg-slate-100 mb-8"></div>

                      {/* Technical Highlights */}
                      <div className="mb-8">
                          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                              <Code2 className="w-4 h-4 text-brand-500" /> Technical Implementation
                          </h3>
                          <ul className="space-y-4">
                              {selectedProject.highlights.map((highlight, idx) => (
                                  <li key={idx} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                      <div className="mt-0.5 flex-shrink-0">
                                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                                      </div>
                                      <span className="text-slate-700 font-medium">{highlight}</span>
                                  </li>
                              ))}
                          </ul>
                      </div>
                      
                      {/* CTA */}
                      <div className="flex justify-end">
                          <button 
                            onClick={() => setSelectedProject(null)}
                            className="px-6 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-colors"
                          >
                              Close Details
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default Projects;