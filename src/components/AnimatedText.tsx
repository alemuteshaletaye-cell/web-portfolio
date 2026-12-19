import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function Char({ char, range, progress }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline">
      <span className="opacity-20" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordStartIndex = charIndex;
        const chars = word.split('');
        charIndex += chars.length + 1;

        return (
          <span key={`word-${wordIdx}`} className="inline-block whitespace-nowrap">
            {chars.map((char, i) => {
              const absoluteIdx = wordStartIndex + i;
              const start = absoluteIdx / totalChars;
              const end = Math.min(1, (absoluteIdx + 1) / totalChars);
              return (
                <Char
                  key={`char-${absoluteIdx}`}
                  char={char}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            })}
            {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        );
      })}
    </p>
  );
}
