"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software Development Engineer",
  "Full-Stack Developer",
  "NestJS & React",
];

export default function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplay(currentRole.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);

          if (charIndex + 1 === currentRole.length) {
            // Pause before deleting
            setTimeout(() => setIsDeleting(true), 2800);
          }
        } else {
          setDisplay(currentRole.slice(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);

          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 55 : 100
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <span className="text-primary">
      {display}
      <span className="typewriter-cursor text-primary/70">|</span>
    </span>
  );
}
