import { useEffect, useRef, useState } from "react";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]";

const ScrambleText = ({
  text,
  className = "",
  speed = 30, // total frames — zyada frames = zyada dikhne wala animation
  frameDelay = 40, // ms — har frame ke beech ka gap (jitna zyada, utna slow)
}) => {
  const [displayText, setDisplayText] = useState(text);

  const animationRef = useRef(null);

  const scramble = () => {
    clearInterval(animationRef.current);

    const original = text;
    let frame = 0;

    animationRef.current = setInterval(() => {
      frame++;

      const progress = Math.min(frame / speed, 1);

      const result = original
        .split("")
        .map((char, index) => {
          // Space ko change nahi karna
          if (char === " ") return " ";

          // Har character gradually original text me return hoga
          const threshold = index / original.length;

          if (progress > threshold) {
            return char;
          }

          return characters[
            Math.floor(Math.random() * characters.length)
          ];
        })
        .join("");

      setDisplayText(result);

      if (frame >= speed) {
        clearInterval(animationRef.current);
        setDisplayText(original);
      }
    }, frameDelay);
  };

  useEffect(() => {
    return () => clearInterval(animationRef.current);
  }, []);

  return (
    <span
      className={className}
      onMouseEnter={scramble}
    >
      {displayText}
    </span>
  );
};

export default ScrambleText;