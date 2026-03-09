"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import GitHubStats from "@/components/GitHubStats";
import {
    Cloud,
    Container,
    Layers,
    Activity,
    Server,
    ShieldCheck,
    Zap,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

const WIDGETS = [
    { label: "Education", value: portfolioData.status.education, icon: Cloud, color: "text-blue-400" },
    { label: "Specializations", value: portfolioData.status.specializations, icon: Layers, color: "text-blue-500" },
    { label: "Focus Areas", value: portfolioData.status.focusAreas, icon: Container, color: "text-cyan-400" },
    { label: "Projects", value: `${portfolioData.status.currentProjects}`, icon: Server, color: "text-purple-400" },
    { label: "Certifications", value: `${portfolioData.status.certifications}`, icon: Zap, color: "text-yellow-400" },
    { label: "Role", value: portfolioData.role.split("|")[0].trim(), icon: ShieldCheck, color: "text-blue-400" },
];

export default function Dashboard() {
    const [currentWidget, setCurrentWidget] = useState(0);

    const nextWidget = () => {
        setCurrentWidget((prev) => (prev + 1) % WIDGETS.length);
    };

    const prevWidget = () => {
        setCurrentWidget((prev) => (prev - 1 + WIDGETS.length) % WIDGETS.length);
    };

    // Auto-change carousel every 2 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWidget((prev) => (prev + 1) % WIDGETS.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const CurrentIcon = WIDGETS[currentWidget].icon;

    return (
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 h-full overflow-y-auto p-1 custom-scrollbar">
            {/* System Status Carousel */}
            <div className="relative w-full">
                <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={prevWidget}
                        className="p-1.5 sm:p-2 rounded-lg bg-terminal-black/50 border border-terminal-blue/20 hover:border-terminal-blue/40 transition-all text-terminal-blue"
                    >
                        <ChevronLeft className="w-4 sm:w-5 h-4 sm:h-5" />
                    </motion.button>

                    <div className="flex-1 flex justify-center">
                        <motion.div
                            key={WIDGETS[currentWidget].label}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="w-full max-w-xs sm:max-w-sm"
                        >
                            <motion.div
                                className="bg-terminal-black/50 border border-terminal-blue/20 p-3 sm:p-4 md:p-6 rounded-lg hover:border-terminal-blue/40 transition-all group"
                            >
                                <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
                                    <CurrentIcon className={`w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 ${WIDGETS[currentWidget].color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                    <div className="flex items-center gap-1">
                                        <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-terminal-blue animate-pulse"></div>
                                        <span className="text-[9px] sm:text-xs text-terminal-blue uppercase font-bold">Live</span>
                                    </div>
                                </div>
                                <h3 className="text-xs sm:text-sm text-terminal-blue font-bold uppercase tracking-wider mb-2 sm:mb-3">{WIDGETS[currentWidget].label}</h3>
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-terminal-blue">{WIDGETS[currentWidget].value}</p>
                            </motion.div>
                        </motion.div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextWidget}
                        className="p-1.5 sm:p-2 rounded-lg bg-terminal-black/50 border border-terminal-blue/20 hover:border-terminal-blue/40 transition-all text-terminal-blue"
                    >
                        <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
                    </motion.button>
                </div>

                {/* Carousel Indicators */}
                <div className="flex justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-3 md:mt-4">
                    {WIDGETS.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => setCurrentWidget(index)}
                            whileHover={{ scale: 1.2 }}
                            className={`h-1 sm:h-1.5 rounded-full transition-all ${
                                index === currentWidget
                                    ? "bg-terminal-blue w-4 sm:w-6"
                                    : "bg-terminal-blue/30 w-1 sm:w-1.5 hover:bg-terminal-blue/60"
                            }`}
                        />
                    ))}
                </div>
            </div>

            {/* GitHub Stats - Real Data from API */}
            <GitHubStats />

            {/* Resource Allocation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="bg-terminal-black/50 border border-terminal-blue/10 p-6 rounded-lg"
            >
                <h2 className="text-sm font-bold uppercase tracking-widest mb-4">Resource Allocation</h2>
                <div className="space-y-4">
                    {[
                        { label: portfolioData.resources.compute.label, value: portfolioData.resources.compute.percentage, desc: portfolioData.resources.compute.description },
                        { label: portfolioData.resources.storage.label, value: portfolioData.resources.storage.percentage, desc: portfolioData.resources.storage.description },
                        { label: portfolioData.resources.network.label, value: portfolioData.resources.network.percentage, desc: portfolioData.resources.network.description },
                    ].map((item) => (
                        <div key={item.label}>
                            <div className="flex justify-between text-[10px] text-terminal-blue-dim uppercase mb-1">
                                <span>{item.label}</span>
                                <span>{item.value}%</span>
                            </div>
                            <div className="text-[9px] text-terminal-blue/40 mb-2">{item.desc}</div>
                            <div className="w-full bg-terminal-blue/10 h-1 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${item.value}%` }}
                                    transition={{ duration: 1, delay: 1 }}
                                    className="bg-terminal-blue h-full"
                                ></motion.div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
