import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-96">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        style={{
          width: 40, height: 40,
          borderRadius: '50%',
          border: '3px solid rgba(0,229,160,0.15)',
          borderTopColor: 'var(--mint)',
        }}
      />
    </div>
  );
}
