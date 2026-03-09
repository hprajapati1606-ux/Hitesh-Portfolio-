"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Terminal from "@/components/Terminal";
import Dashboard from "@/components/Dashboard";
import BootScreen from "@/components/BootScreen";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [activeCommand, setActiveCommand] = useState<string | null>(null);

  const handleSidebarCommand = (cmd: string) => {
    // Trigger the command in the terminal
    setActiveCommand(cmd);
    // Reset after a short delay so it can be re-triggered
    setTimeout(() => setActiveCommand(null), 100);
  };

  return (
    <main className="h-screen w-screen bg-terminal-black text-terminal-blue flex overflow-hidden selection:bg-terminal-blue selection:text-terminal-black">
      <AnimatePresence>
        {booting && (
          <motion.div
            key="bootscreen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[200]"
          >
            <BootScreen onComplete={() => setBooting(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex h-full w-full flex-col md:flex-row"
        >
          {/* CRT Overlay Effect */}
          <div className="fixed inset-0 pointer-events-none z-[150] crt-effect opacity-20"></div>

          <div className="hidden md:block">
            <Sidebar onCommand={handleSidebarCommand} />
          </div>

          <div className="flex-1 flex flex-col p-3 sm:p-4 md:p-6 gap-3 sm:gap-4 md:gap-6 overflow-hidden">
            {/* Header / Top Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-terminal-blue/40 pb-3 sm:pb-4 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tighter uppercase terminal-glow text-terminal-blue">
                  Hitesh Portfolio
                </h2>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] text-terminal-blue/80 uppercase tracking-[0.2em] font-bold">
                  Information Technology
                </p>
              </div>
              <div className="hidden flex items-center gap-4 text-xs font-mono">
                <div className="flex flex-col items-end">
                  <span className="text-terminal-blue/80 font-bold">LATENCY</span>
                  <span className="text-terminal-blue">14ms</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-terminal-blue/80 font-bold">UPTIME</span>
                  <span className="text-terminal-blue">99.99%</span>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6 overflow-hidden">
              {/* Terminal Section (Left/Top) */}
              <div className="flex-1 min-h-[300px] sm:min-h-[400px] md:min-h-[400px] lg:min-h-0 w-full lg:flex-1">
                <Terminal triggerCommand={activeCommand || undefined} />
              </div>

              {/* GUI Dashboard Section (Right/Bottom) */}
              <div className="w-full h-auto max-h-[300px] sm:max-h-[350px] lg:max-h-none lg:h-full lg:w-[400px] xl:w-[500px] overflow-hidden">
                <Dashboard />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </main>
  );
}
