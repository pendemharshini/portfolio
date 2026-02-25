import React, { useRef, useState, useEffect } from 'react';
import { EXPERIENCE_TIMELINE } from '../constants';
import { 
    Clock, 
    BookOpen, 
    Terminal, 
    CheckCircle2, 
    Download, 
    ArrowRight, 
    Code,
    Cpu,
    Layout,
    ChevronRight,
    PlayCircle,
    Hash
} from 'lucide-react';

// --- Utility Hooks ---

const useOnScreen = (ref: React.RefObject<Element | null>, rootMargin = "0px") => {
    const [isIntersecting, setIntersecting] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIntersecting(entry.isIntersecting),
            { rootMargin }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref, rootMargin]);
    return isIntersecting;
};

// --- Components ---

const TerminalWindow = ({ items, isVisible, title = "lab_exercise.py" }: { items: string[], isVisible: boolean, title?: string }) => (
    <div className="bg-[#0D1117] rounded-xl overflow-hidden font-mono text-sm relative group border border-slate-800 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
        {/* VS Code Style Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#161B22] border-b border-slate-800">
            <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 ml-2 px-2 py-0.5 rounded bg-[#1f2428] text-xs text-slate-400 border border-slate-700/50">
                    <Code className="w-3 h-3 text-blue-400" />
                    <span>{title}</span>
                </div>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-slate-500 font-medium">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Python 3.10</span>
                <span>UTF-8</span>
            </div>
        </div>

        {/* Content Area */}
        <div className="p-5 relative">
            <div className="absolute top-0 left-0 bottom-0 w-12 border-r border-slate-800/50 bg-[#0D1117] text-slate-700 text-right pr-3 pt-5 select-none text-xs leading-6 font-mono">
                {items.map((_, i) => <div key={i}>{i + 1}</div>)}
                <div>{items.length + 1}</div>
            </div>
            
            <div className="pl-12 space-y-1.5 relative z-10">
                {items.map((item, i) => (
                    <div 
                        key={i} 
                        className={`flex gap-3 text-slate-300 transition-all duration-500 ease-out leading-6 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                        style={{ transitionDelay: `${i * 150}ms` }}
                    >
                        <span className="typing-effect text-blue-300">{item}</span>
                    </div>
                ))}
                <div className={`flex gap-2 mt-2 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${items.length * 150 + 200}ms` }}>
                     <span className="w-2 h-5 bg-blue-500 animate-pulse"></span>
                </div>
            </div>

            {/* Editor Glow */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        </div>
    </div>
);

const Experience: React.FC = () => {
    const [activeItem, setActiveItem] = useState(1);
    const [scrollProgress, setScrollProgress] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            
            const { top, height } = containerRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Calculate progress line
            let progress = ((window.scrollY - (containerRef.current.offsetTop - viewportHeight/2)) / height);
            progress = Math.max(0, Math.min(1, progress));
            setScrollProgress(progress);

            // Determine active item
            itemRefs.current.forEach((ref, index) => {
                if (ref) {
                    const rect = ref.getBoundingClientRect();
                    // Active window: somewhat in the middle of screen
                    if (rect.top < viewportHeight * 0.5 && rect.bottom > viewportHeight * 0.3) {
                        setActiveItem(index + 1);
                    }
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-slate-900 overflow-hidden font-sans selection:bg-brand-500/20">
            
            {/* --- Hero Header --- */}
            <div className="relative pt-32 pb-16 md:pt-48 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="relative z-10">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 animate-fade-in-up [animation-delay:100ms] text-slate-900 leading-[1.1]">
                        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-600 animate-gradient-x">Experience</span> <br className="hidden md:block"/> & Expertise.
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-slate-500 leading-relaxed max-w-2xl animate-fade-in-up [animation-delay:200ms] font-light">
                        A timeline of building, scaling, and deploying intelligent systems across various industries.
                    </p>
                </div>

                {/* Background Blobs */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
            </div>

            {/* --- Main Interface --- */}
            <div ref={containerRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-40">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    
                    {/* --- Navigation Sidebar (Desktop) --- */}
                    <div className="hidden lg:block lg:col-span-3">
                        <div className="sticky top-32 space-y-8">
                            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                <div className="p-4 pb-2">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Timeline</h3>
                                </div>
                                <div className="space-y-1 relative">
                                    {EXPERIENCE_TIMELINE.map((item, idx) => {
                                        const isActive = activeItem === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => {
                                                    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                }}
                                                className={`w-full group relative flex items-center justify-between px-4 py-3 text-sm font-medium transition-all duration-300 rounded-xl ${
                                                    isActive 
                                                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105' 
                                                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className={`flex items-center justify-center w-6 h-6 rounded-md text-[10px] font-bold transition-colors ${
                                                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                                                    }`}>
                                                        0{item.id}
                                                    </span>
                                                    <span className="truncate max-w-[150px]">{item.title.split('@')[0]}</span>
                                                </div>
                                                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse"></div>}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Info Card */}
                            <div className="bg-gradient-to-br from-indigo-500 to-brand-600 rounded-2xl p-6 text-white shadow-xl shadow-brand-500/20 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                                <Download className="w-8 h-8 mb-4 text-white/80" />
                                <h4 className="font-bold text-lg mb-1">My Resume</h4>
                                <p className="text-indigo-100 text-xs mb-4 leading-relaxed opacity-80">
                                    Download my full CV for a detailed technical breakdown.
                                </p>
                                <button className="w-full py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-brand-600 transition-all">
                                    Download CV
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* --- Content Timeline --- */}
                    <div className="lg:col-span-9 relative">
                        
                        {/* Connecting Line */}
                        <div className="absolute left-0 lg:left-[35px] top-0 bottom-0 w-[2px] bg-slate-100 hidden md:block">
                            <div 
                                className="absolute top-0 left-0 w-full bg-gradient-to-b from-brand-500 via-purple-500 to-brand-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-100 ease-linear"
                                style={{ height: `${scrollProgress * 100}%` }}
                            ></div>
                        </div>

                        <div className="space-y-20 md:space-y-32">
                            {EXPERIENCE_TIMELINE.map((item, index) => (
                                <ExperienceCard 
                                    key={item.id} 
                                    item={item} 
                                    isActive={activeItem === item.id}
                                    ref={(el) => { itemRefs.current[index] = el; }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Sub-Component: Experience Card ---

const ExperienceCard = React.forwardRef<HTMLDivElement, { item: any, isActive: boolean }>(({ item, isActive }, ref) => {
    const internalRef = useRef<HTMLDivElement>(null);
    const isVisible = useOnScreen(internalRef, "-100px");

    return (
        <div 
            ref={ref} 
            className={`relative pl-0 md:pl-16 lg:pl-24 transition-all duration-1000 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-8 grayscale-[0.3]'}`}
        >
            {/* Timeline Node */}
            <div className={`hidden md:flex absolute left-[-6px] lg:left-[28px] top-10 w-[18px] h-[18px] rounded-full border-[4px] z-10 transition-all duration-500 ${
                isActive 
                ? 'bg-white border-brand-500 shadow-[0_0_0_4px_rgba(59,130,246,0.2)] scale-125' 
                : 'bg-slate-50 border-slate-300'
            }`}></div>

            <div ref={internalRef} className="group">
                {/* Main Card Container */}
                <div className={`relative bg-white rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                    isActive 
                    ? 'border-brand-100 shadow-[0_20px_60px_-10px_rgba(59,130,246,0.1)]' 
                    : 'border-slate-200 shadow-sm'
                }`}>
                    
                    {/* Active State Gradient Header */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>

                    {/* Card Body */}
                    <div className="p-8 md:p-10">
                        
                        {/* Header */}
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-10">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border transition-colors ${
                                        isActive 
                                        ? 'bg-brand-50 text-brand-700 border-brand-100' 
                                        : 'bg-slate-50 text-slate-500 border-slate-100'
                                    }`}>
                                        Role 0{item.id}
                                    </span>
                                    <span className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <Clock className="w-3.5 h-3.5 mr-1.5" /> {item.duration}
                                    </span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-display tracking-tight mb-4">
                                    {item.title}
                                </h2>
                                <p className="text-lg text-slate-500 leading-relaxed font-light border-l-4 border-slate-100 pl-4">
                                    {item.objective}
                                </p>
                            </div>
                            
                            {/* Decorative Big Number */}
                            <div className="hidden xl:block">
                                <span className="text-8xl font-bold text-slate-50 font-display select-none">
                                    0{item.id}
                                </span>
                            </div>
                        </div>

                        {/* Content Split */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 border-t border-slate-100 pt-10">
                            
                            {/* Theory Section */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                                        <BookOpen className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <h3 className="font-bold text-lg text-slate-900">Key Contributions</h3>
                                </div>
                                
                                <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100 hover:border-indigo-100 transition-colors">
                                    <ul className="space-y-4">
                                        {item.topics.map((topic: string, i: number) => (
                                            <li key={i} className="flex items-start text-slate-600 group/topic">
                                                <div className="mt-1.5 mr-3 flex-shrink-0 text-slate-300 group-hover/topic:text-indigo-500 transition-colors">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                </div>
                                                <span className="text-sm font-medium leading-relaxed group-hover/topic:text-slate-900 transition-colors">
                                                    {topic}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Labs Section */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
                                        <Terminal className="w-5 h-5 text-brand-600" />
                                    </div>
                                    <h3 className="font-bold text-lg text-slate-900">Technical Focus</h3>
                                </div>

                                {/* VS Code Block */}
                                <TerminalWindow 
                                    items={item.handsOn} 
                                    isVisible={isVisible} 
                                    title={`experience_${item.id}_focus.py`} 
                                />
                                
                                {/* Quick Skills Tags */}
                                <div className="flex flex-wrap gap-2">
                                    <div className="px-3 py-1 rounded-md bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                                        Professional Impact
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
});
ExperienceCard.displayName = 'ExperienceCard';

export default Experience;