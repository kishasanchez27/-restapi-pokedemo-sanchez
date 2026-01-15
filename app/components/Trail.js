"use client";
import { motion, AnimatePresence } from "framer-motion";
import React from 'react';

export default function Trail({ open, children }) {
  const items = React.Children.toArray(children);
  
  return (
    <div className="space-y-2">
      {items.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ 
            opacity: open ? 1 : 0, 
            x: open ? 0 : 20 
          }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.1,
            ease: "easeOut" 
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}