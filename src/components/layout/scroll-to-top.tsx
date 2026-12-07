"use client";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollToTop = () => {
  if (typeof window === "undefined") return;

  const [allowScroll, setAllowScroll] = useState(false);

  const scroll = () => window.scrollTo({ top: 0, behavior: "smooth" });

  useEffect(() => {
    const handleScroll = () =>
      setAllowScroll(window.pageYOffset >= window.innerHeight);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!allowScroll) return;

  return (
    <div className="fixed bottom-10 right-10 z-10 flex items-center">
      <span onClick={scroll} className="bg-secondary-alt p-3 rounded-full">
        <ChevronUp className="text-white" />
      </span>
    </div>
  );
};

export default ScrollToTop;
