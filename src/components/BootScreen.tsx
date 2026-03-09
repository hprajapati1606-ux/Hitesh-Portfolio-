"use client";

import { useState, useEffect } from "react";

const BOOT_LOGS = [
    "Initializing DevOps Portfolio OS v1.0.4...",
    "Loading Docker engine modules...",
    "Checking Kubernetes cluster health...",
    "Connecting to AWS regions: us-east-1, eu-west-1",
    "Synchronizing Terraform state...",
    "Running CI/CD pipeline health checks...",
    "Securing Linux kernel: OK",
    "Starting Terminal interface...",
    "System Ready.",
];

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
    const [logs, setLogs] = useState<string[]>([]);
    const [index, setIndex] = useState(0);
    const [showWelcome, setShowWelcome] = useState(false);

    useEffect(() => {
        if (index < BOOT_LOGS.length) {
            const timer = setTimeout(() => {
                setLogs((prev) => [...prev, BOOT_LOGS[index]]);
                setIndex((prev) => prev + 1);
            }, 300 + Math.random() * 500);
            return () => clearTimeout(timer);
        } else {
            const welcomeTimer = setTimeout(() => {
                setShowWelcome(true);
            }, 800);
            const completeTimer = setTimeout(onComplete, 4500);
            return () => {
                clearTimeout(welcomeTimer);
                clearTimeout(completeTimer);
            };
        }
    }, [index, onComplete]);

    return (
        <div className="fixed inset-0 bg-terminal-black flex flex-col p-8 font-mono text-terminal-blue z-[200] overflow-hidden">
            <div className="scanline"></div>
            <div className="flex-1 overflow-auto whitespace-pre-wrap">
                {logs.map((log, i) => (
                    <div key={i} className="mb-1">
                        <span className="text-terminal-blue font-bold">[ OK ]</span> {log}
                    </div>
                ))}
                {index < BOOT_LOGS.length && (
                    <div className="typing-cursor"></div>
                )}
            </div>

            {showWelcome && (
                <div className="absolute inset-0 flex items-center justify-center bg-terminal-black/90 backdrop-blur-sm">
                    <div className="text-center">
                        <div className="welcome-text text-3xl font-bold mb-4">
                            Welcome to
                        </div>
                        <div className="welcome-main text-5xl font-bold tracking-wider">
                            Hitesh Prajapati
                        </div>
                        <div className="welcome-glow mt-6 text-terminal-blue/70 text-sm uppercase tracking-widest">
                            ✦ Portfolio ✦
                        </div>
                    </div>
                </div>
            )}

            <div className="absolute bottom-4 right-8 text-terminal-blue/60 text-xs font-bold uppercase tracking-widest">
                CPU: AMD RYZEN 9 5950X | MEM: 64GB DDR4 | KERNEL: 5.15.0-76-GENERIC
            </div>
        </div>
    );
}
