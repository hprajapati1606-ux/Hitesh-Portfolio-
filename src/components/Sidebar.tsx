"use client";

import {
    User,
    Code,
    Briefcase,
    Award,
    Mail,
    Github,
    Linkedin,
    Terminal as TerminalIcon,
    Cpu
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const NAV_ITEMS = [
    { label: "About", icon: User, command: "about" },
    { label: "Skills", icon: Code, command: "skills" },
    { label: "Projects", icon: Cpu, command: "projects" },
    { label: "Experience", icon: Briefcase, command: "experience" },
    { label: "Certifications", icon: Award, command: "certifications" },
    { label: "Contact", icon: Mail, command: "contact" },
];

export default function Sidebar({ onCommand }: { onCommand: (cmd: string) => void }) {
    return (
        <aside className="w-full md:w-64 bg-terminal-black border-r-0 md:border-r border-terminal-blue/20 flex flex-col h-auto md:h-full">
            <div className="p-3 sm:p-4 md:p-6 border-b border-terminal-blue/20">
                <p className="text-[9px] sm:text-[10px] md:text-[10px] text-terminal-blue/80 uppercase tracking-widest font-bold">Information Technology</p>
            </div>

            <nav className="flex-1 p-2 sm:p-3 md:p-4 flex flex-col gap-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => onCommand(item.command)}
                        className="flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-md text-terminal-blue/70 hover:text-terminal-blue hover:bg-terminal-blue/10 transition-all group text-xs sm:text-sm"
                    >
                        <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span className="hidden sm:inline">{item.label}</span>
                    </button>
                ))}

                <div className="mt-4 sm:mt-8 pt-4 sm:pt-8 border-t border-terminal-blue/20 flex flex-col gap-2">
                    <a
                        href={portfolioData.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-terminal-blue/60 hover:text-terminal-blue transition-colors text-xs sm:text-sm font-bold"
                    >
                        <Github className="w-4 h-4" />
                        <span className="hidden sm:inline">GitHub Profile</span>
                    </a>
                    <a
                        href={portfolioData.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-terminal-blue/60 hover:text-terminal-blue transition-colors text-xs sm:text-sm font-bold"
                    >
                        <Linkedin className="w-4 h-4" />
                        <span className="hidden sm:inline">LinkedIn</span>
                    </a>
                    <a
                        href={`mailto:${portfolioData.contact.email}`}
                        className="flex items-center gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-terminal-blue/60 hover:text-terminal-blue transition-colors text-xs sm:text-sm font-bold"
                    >
                        <Mail className="w-4 h-4" />
                        <span className="hidden sm:inline">Email Me</span>
                    </a>
                </div>
            </nav>

            <div className="p-2 sm:p-3 md:p-4 border-t border-terminal-blue/20">
                <div className="flex items-center gap-2 text-[8px] sm:text-[10px] text-terminal-blue/60 uppercase font-bold">
                    <div className="w-2 h-2 rounded-full bg-terminal-blue animate-pulse"></div>
                    <span>System Online</span>
                </div>
            </div>
        </aside>
    );
}
