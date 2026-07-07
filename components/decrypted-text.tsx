"use client";

import { useEffect, useRef, useState } from "react";

type RevealDirection = "start" | "end" | "center";
type AnimateOn = "view" | "hover" | "both" | "load";

type DecryptedTextProps = {
  text: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: RevealDirection;
  useOriginalCharsOnly?: boolean;
  characters?: string;
  className?: string;
  encryptedClassName?: string;
  parentClassName?: string;
  animateOn?: AnimateOn;
};

const DEFAULT_CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[]{}<>/*+%$#@!";

function buildRevealOrder(length: number, direction: RevealDirection) {
  if (direction === "end") {
    return Array.from({ length }, (_, index) => length - index - 1);
  }

  if (direction === "center") {
    const order: number[] = [];
    const middle = Math.floor((length - 1) / 2);

    for (let offset = 0; offset < length; offset += 1) {
      const left = middle - offset;
      const right = middle + offset + (length % 2 === 0 ? 1 : 0);

      if (left >= 0) {
        order.push(left);
      }

      if (right < length) {
        order.push(right);
      }
    }

    return Array.from(new Set(order));
  }

  return Array.from({ length }, (_, index) => index);
}

function pickCharacter(
  pool: string[],
  fallback: string,
  index: number,
  tick: number,
) {
  if (pool.length === 0) {
    return fallback;
  }

  return pool[(index * 11 + tick * 17) % pool.length];
}

export function DecryptedText({
  text,
  speed = 38,
  maxIterations = 14,
  sequential = true,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  characters = DEFAULT_CHARACTERS,
  className = "",
  encryptedClassName = "",
  parentClassName = "",
  animateOn = "hover",
}: DecryptedTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const startsScrambled =
    animateOn === "view" || animateOn === "both" || animateOn === "load";
  const [isActive, setIsActive] = useState(animateOn === "load");
  const [hasAnimated, setHasAnimated] = useState(animateOn === "load");
  const [revealedCount, setRevealedCount] = useState(
    startsScrambled ? 0 : text.length,
  );
  const [tick, setTick] = useState(0);
  const [isScrambling, setIsScrambling] = useState(startsScrambled);

  const revealOrder = buildRevealOrder(text.length, revealDirection);
  const originalCharacters = Array.from(
    new Set(text.split("").filter((char) => char !== " ")),
  );
  const characterPool = useOriginalCharsOnly
    ? originalCharacters
    : characters.split("");

  useEffect(() => {
    if (!isActive) {
      return;
    }

    let iterations = 0;
    const interval = window.setInterval(() => {
      setTick((current) => current + 1);

      if (sequential) {
        setRevealedCount((current) => {
          const next = Math.min(current + 1, revealOrder.length);

          if (next >= revealOrder.length) {
            window.clearInterval(interval);
            setIsScrambling(false);
          }

          return next;
        });
        return;
      }

      iterations += 1;
      if (iterations >= maxIterations) {
        window.clearInterval(interval);
        setIsScrambling(false);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [
    animateOn,
    isActive,
    maxIterations,
    revealOrder.length,
    sequential,
    speed,
    text.length,
  ]);

  useEffect(() => {
    if (animateOn !== "view" && animateOn !== "both") {
      return;
    }

    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          setTick(0);
          setRevealedCount(0);
          setIsScrambling(true);
          setIsActive(true);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [animateOn, hasAnimated]);

  const handleMouseEnter = () => {
    if (animateOn === "hover" || animateOn === "both") {
      setTick(0);
      setRevealedCount(0);
      setIsScrambling(true);
      setIsActive(true);
    }
  };

  const handleMouseLeave = () => {
    if (animateOn === "hover") {
      setIsActive(false);
      setRevealedCount(text.length);
      setTick(0);
      setIsScrambling(false);
    }
  };

  const revealed = sequential
    ? new Set(revealOrder.slice(0, revealedCount))
    : new Set<number>();

  return (
    <span
      ref={containerRef}
      className={`inline-block whitespace-pre-wrap ${parentClassName}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split("").map((char, index) => {
          if (char === " ") {
            return <span key={index}>&nbsp;</span>;
          }

          const showOriginal = !isScrambling || revealed.has(index);
          const rendered = showOriginal
            ? char
            : pickCharacter(characterPool, char, index, tick);

          return (
            <span
              key={index}
              className={showOriginal ? className : encryptedClassName || className}
            >
              {rendered}
            </span>
          );
        })}
      </span>
    </span>
  );
}
