import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-4 group">
              <span className="text-xl font-bold text-slate-900 tracking-tight font-display">
                Harshini<span className="text-brand-600">.P</span>
              </span>
            </Link>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              AI/ML Engineer specializing in building intelligent, real-world solutions 
              using data-driven modeling and algorithm development.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link to="/experience" className="text-slate-500 hover:text-brand-600 transition-colors">Experience</Link></li>
              <li><Link to="/projects" className="text-slate-500 hover:text-brand-600 transition-colors">Projects</Link></li>
              <li><Link to="/skills" className="text-slate-500 hover:text-brand-600 transition-colors">Skills</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://linkedin.com/in/harshini-pendem-07554027b" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:harshinipendem10@gmail.com" className="text-slate-400 hover:text-brand-600 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Harshini Pendem. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;