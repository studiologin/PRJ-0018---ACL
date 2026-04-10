'use client';
import {motion} from 'motion/react';

export function FadeIn({children, className, direction = 'up', delay = 0}: {children: React.ReactNode, className?: string, direction?: 'up' | 'right' | 'left' | 'down', delay?: number}) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 20 : direction === 'down' ? -20 : 0,
      x: direction === 'left' ? 20 : direction === 'right' ? -20 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    },
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{once: true}}
      variants={variants}
      transition={{duration: 0.5, delay}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
