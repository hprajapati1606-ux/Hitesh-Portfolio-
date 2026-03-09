"use client";

import { useState, useEffect, useRef } from "react";
import { handleCommand } from "@/utils/commands";

interface HistoryItem {
    command: string;
    output: string[];
}

export default function Terminal({ triggerCommand }: { triggerCommand?: string }) {
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Initial help command
    useEffect(() => {
        if (history.length === 0) {
            setHistory([{ command: "welcome", output: ["Welcom To Hitesh Prajapati", "Type 'help' to see available commands."] }]);
        }
    }, [history.length]);

    // Handle external trigger (from sidebar)
    useEffect(() => {
        if (triggerCommand) {
            processCommand(triggerCommand);
        }
    }, [triggerCommand]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const processCommand = (cmd: string) => {
        if (cmd.toLowerCase().trim() === "clear") {
            setHistory([]);
            return;
        }
        const output = handleCommand(cmd);
        setHistory((prev) => [...prev, { command: cmd, output }]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            processCommand(input);
            setInput("");
        }
    };

    return (
        <div
            className="bg-terminal-black/80 border border-terminal-blue/40 rounded-lg p-2 sm:p-3 md:p-4 font-mono text-terminal-blue h-full flex flex-col shadow-[0_0_20px_rgba(0,212,255,0.15)] overflow-hidden relative"
            onClick={() => inputRef.current?.focus()}
        >
            <div className="flex items-center justify-between mb-1.5 sm:mb-2 text-[9px] sm:text-xs text-terminal-blue/80 uppercase tracking-widest border-b border-terminal-blue/40 pb-1 font-bold">
                <span>Terminal - bash</span>
                <span>tty1</span>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto mb-1.5 sm:mb-2 custom-scrollbar">
                {history.map((item, i) => (
                    <div key={i} className="mb-2 sm:mb-3 md:mb-4">
                        {item.command !== "welcome" && (
                            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                                <span className="text-terminal-blue/80 font-bold truncate">user@portfolio:~$</span>
                                <span className="truncate">{item.command}</span>
                            </div>
                        )}
                        <div className="mt-0.5 sm:mt-1 ml-1 sm:ml-2 text-terminal-blue/90 whitespace-pre-wrap text-xs sm:text-sm">
                            {item.output.map((line, li) => (
                                <div key={li} className="break-words">{line}</div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                <span className="text-terminal-blue/80 font-bold truncate">user@portfolio:~$</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="bg-transparent border-none outline-none flex-1 text-terminal-blue caret-terminal-blue min-w-0"
                    autoFocus
                />
            </form>
        </div>
    );
}
