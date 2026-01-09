"use client";

import { motion } from "framer-motion";

interface Props {
  activeTab: string;
  setActiveTab: (activeTab: string) => void;
}

const MiniTab = ({ activeTab, setActiveTab }: Props) => {
  const tabs = [
    { id: "about", label: "Haqida" },
    { id: "comments", label: "Kommentlar" },
  ];

  return (
    <div className="bg-white border-b border-primary/20 shadow-sm">
      <nav className="container mx-auto">
        <ul className="flex items-center gap-6">
          {tabs.map((tab) => (
            <motion.li
              key={tab.id}
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}>
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`px-2 py-4 text-lg font-medium transition-colors
                  ${
                    activeTab === tab.id
                      ? "text-secondary"
                      : "text-primary/80 hover:text-primary"
                  }`}
                aria-selected={activeTab === tab.id}
                role="tab">
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-secondary"
                    layoutId="underline"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            </motion.li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default MiniTab;
