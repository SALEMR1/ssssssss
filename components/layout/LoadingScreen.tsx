'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setVisible(false), 280);
    return () => clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-[200] bg-white flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200">
              <Image src="/logo.png" alt="" width={56} height={56} priority className="w-full h-full object-cover" />
            </div>
            <p className="text-saey-navy font-bold text-base">سعي للتسويق الرقمي</p>
            <div className="w-28 h-0.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-saey-blue rounded-full animate-[loading_0.28s_ease-out_forwards]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
