"use client";

import { useRef } from "react";
import Particles from "@/components/Particles";
import SplineScene from "@/components/SplineScene";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const NARRATION_TEXT = "Every great idea begins with curiosity.";

export default function Home() {
  const sceneRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const mysteryRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
  const hasNarratedRef = useRef(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  function stopNarration() {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
  }

  function playNarration() {
    if (hasNarratedRef.current || !("speechSynthesis" in window)) return;

    stopNarration();

    const utterance = new SpeechSynthesisUtterance(NARRATION_TEXT);
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.rate = 0.86;
    utterance.pitch = 0.92;
    utterance.volume = 0.8;
    utteranceRef.current = utterance;
    hasNarratedRef.current = true;
    window.speechSynthesis.speak(utterance);
  }

  useGSAP(() => {
    if (
      !sceneRef.current ||
      !heroRef.current ||
      !mysteryRef.current ||
      !hazeRef.current
    ) {
      return;
    }

    gsap.set(heroRef.current, {
      opacity: 0,
      y: 36,
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sceneRef.current,
        start: "top top",
        end: "+=500",
        scrub: true,
        onUpdate: (self) => {
          if (self.progress > 0.04 && self.progress < 0.48) {
            playNarration();
          }

          if (self.progress >= 0.58) {
            stopNarration();
          }

          if (self.progress < 0.01) {
            hasNarratedRef.current = false;
            stopNarration();
          }
        },
      },
    });

    timeline
      .to(
        hazeRef.current,
        {
          opacity: 0.04,
          ease: "none",
        },
        0,
      )
      .to(
        mysteryRef.current,
        {
          scale: 1.28,
          opacity: 0.72,
          filter: "blur(10px)",
          ease: "none",
        },
        0,
      )
      .to(
        heroRef.current,
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
        },
        0.04,
      )
      .to(
        heroRef.current,
        {
          opacity: 0,
          y: -86,
          ease: "none",
        },
        0.52,
      );

    return () => {
      stopNarration();
    };
  }, []);

  return (
    <main className="relative h-[200vh] w-screen overflow-x-hidden bg-black">
      <section ref={sceneRef} className="sticky top-0 h-screen w-screen overflow-hidden">
        <div className="absolute inset-0">
          <SplineScene />
        </div>

        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(115deg,rgba(255,183,64,0.08),transparent_34%,rgba(13,8,4,0.38)_78%)]" />

        <Particles />

        <div className="absolute inset-0 pointer-events-none">
          <div
            ref={mysteryRef}
            className="scene-one-mystery absolute left-1/2 top-[62%] h-[22vmin] w-[22vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/22 blur-[28px]"
          />
          <div className="absolute left-1/2 top-[64%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/9 blur-[170px]" />
          <div className="absolute left-[16%] top-[18%] h-[300px] w-[300px] rounded-full bg-orange-300/6 blur-[110px]" />
        </div>

        <div className="scene-one-fog absolute inset-0 pointer-events-none opacity-55" />
        <div className="scene-one-light absolute inset-0 pointer-events-none" />

        <div
          ref={hazeRef}
          className="absolute inset-0 pointer-events-none bg-black/5"
        />

        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_57%,transparent_22%,rgba(0,0,0,0.12)_52%,rgba(0,0,0,0.86)_100%)]" />

        <div ref={heroRef} className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-[30vh] w-[min(90vw,760px)] -translate-x-1/2 text-center">
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-normal text-white drop-shadow-[0_0_25px_rgba(255,200,61,0.15)] md:text-5xl lg:text-6xl">
              Every great idea
              <br />
              begins with{" "}
              <span className="bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                curiosity.
              </span>
            </h1>
            <p className="mt-7 text-base font-normal tracking-normal text-white/70">
              Scroll to begin the journey
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
