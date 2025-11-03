
"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [micEnabled, setMicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Very small placeholder: connect microphone to an <audio> element for monitoring.
    // Real-time pitch/MIDI analysis will be added later.
    if (!micEnabled) return;
    let stream: MediaStream | null = null;
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(s => {
        stream = s;
        if (audioRef.current) {
          audioRef.current.srcObject = stream;
          audioRef.current.play();
        }
      })
      .catch(console.error);
    return () => {
      stream?.getTracks().forEach(t => t.stop());
    };
  }, [micEnabled]);

  return (
    <main>
      <Header />
      <Hero />

      <section className="mx-auto max-w-6xl px-6 pb-4">
        <div className="rounded-2xl p-6 ring-1 ring-white/10 bg-white/5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold">Prototype détection micro</div>
              <p className="text-sm opacity-80">
                Active le micro pour tester la capture audio (démo). L’analyse de notes viendra ensuite.
              </p>
            </div>
            <button
              onClick={() => setMicEnabled(v => !v)}
              className={"rounded-xl px-4 py-2 font-semibold " + (micEnabled ? "bg-white text-black" : "ring-1 ring-white/40 hover:bg-white/5")}
            >
              {micEnabled ? "Couper le micro" : "Activer le micro"}
            </button>
          </div>
          <audio ref={audioRef} className="mt-4 w-full" controls />
        </div>
      </section>

      <Features />
      <CTA />
      <About />
      <Footer />
    </main>
  );
}
