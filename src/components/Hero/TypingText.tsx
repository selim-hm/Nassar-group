"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
};

export const TypingText: React.FC<Props> = ({
  text,
  className = "",
  speed = 50,
  delay = 0,
}) => {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsComplete(false);
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, speed, delay]);

  return (
    <span className={className}>
      {displayText}
      {!isComplete && <span className="inline-block w-2 h-6 bg-current animate-pulse ml-1" aria-hidden="true" />}
    </span>
  );
};