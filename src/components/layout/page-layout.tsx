import { Header } from "./header";
import { Footer } from "./footer";
import { ReactNode } from "react";
import { motion } from "framer-motion";

export const PageLayout = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background selection:bg-primary/20 selection:text-primary">
      <Header />
      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`flex-1 flex flex-col ${className}`}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};
