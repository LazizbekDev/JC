import { useEffect, useRef, useState } from "react";
import PrismaticBurst from '@/components/PrismaticBurst';
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import LoaderScreen from "@/components/Loader";
import MusicController from "@/components/MusicController";


function FadeInText({ children, className = "", threshold = 0.2 }) {
    const [ref, inView] = useInView({ threshold, triggerOnce: false });

    return (
        <motion.p
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={{
                opacity: inView ? 1 : 0,
                y: inView ? 0 : 60,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.p>
    );
}

function Index() {
    const audioRef = useRef(null);
    const [started, setStarted] = useState(false);

    const handleStart = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0;
            audioRef.current.play(); // 🔥 MOBILE UNLOCK
        }
        setStarted(true);
    };
    useEffect(() => {
        // === Lenis smooth scroll ===
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t) => 1 - Math.pow(1 - t, 3),
            smoothWheel: true,
            smoothTouch: true,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

    }, []);


    return (
        <div className="relative text-[#f0ebe3] min-h-screen overflow-x-hidden font-['Playfair_Display',serif]">
            <audio ref={audioRef} src="/bg.mp3" loop />

            <LoaderScreen onClick={handleStart} />
            {started && <MusicController audioRef={audioRef} />}

            {/* === PRISMATIC BURST BACKGROUND === */}
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <PrismaticBurst
                    animationType="rotate3d"
                    intensity={1.8}
                    speed={0.4}
                    distort={1.2}
                    paused={false}
                    offset={{ x: 0, y: 0 }}
                    hoverDampness={0.3}
                    rayCount={32}
                    mixBlendMode="screen"
                    colors={['#ff007a', '#8b4dff', '#4da8ff', '#ffffff', '#ff8b4d']}
                />
            </div>

            {/* Dark overlay */}
            <div className="fixed inset-0 from-[#0a0a0c]/60 via-transparent to-[#0a0a0c]/70 pointer-events-none -z-5" />

            {/* Floating particles */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
                {[...Array(25)].map((_, i) => (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 25}s`,
                            animationDuration: `${25 + Math.random() * 25}s`,
                        }}
                    />
                ))}
            </div>

            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center relative px-6">
                <div className="text-center max-w-4xl mx-auto space-y-8">
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        Some moments pass quietly.
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        But the day I met you,
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        something quietly shifted inside me.
                    </FadeInText>

                    <FadeInText
                        className="subtext text-lg md:text-xl text-[#a09890] mt-20"
                        threshold={0.1}
                    >
                        It hasn't been long —
                    </FadeInText>
                    <FadeInText
                        className="subtext text-lg md:text-xl text-[#a09890]"
                        threshold={0.1}
                    >
                        yet it feels strangely familiar.
                    </FadeInText>
                </div>
            </section>

            {/* Destiny Section */}
            <section className="min-h-screen flex items-center justify-center relative px-6 py-24">
                <div className="text-center max-w-4xl mx-auto space-y-6">
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        I wasn't searching for anyone.
                    </FadeInText>
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        But in the shortest time,
                    </FadeInText>
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        you've become my favorite surprise.
                    </FadeInText>

                    <div className="mt-16 space-y-5">
                        <FadeInText className="text-line text-xl md:text-2xl lg:text-3xl text-[#c4bdb3]">
                            True connection doesn't measure in years.
                        </FadeInText>
                        <FadeInText className="text-line text-xl md:text-2xl lg:text-3xl text-[#c4bdb3]">
                            Sometimes, it arrives all at once.
                        </FadeInText>
                    </div>
                </div>
            </section>

            {/* Additional sections follow same pattern */}
            <section className="min-h-screen flex items-center justify-center relative px-6 py-24">
                <div className="text-center max-w-4xl mx-auto space-y-8">
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        A new year is coming.
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        Quietly, just like every other day.
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        But this time,
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
                        it feels different.
                    </FadeInText>
                </div>
            </section>

            {/* Calm Romantic Section */}
            <section className="min-h-screen flex items-center justify-center relative px-6 py-24">
                <div className="text-center max-w-4xl mx-auto space-y-7">
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        With you, silence feels safe.
                    </FadeInText>
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        Every conversation feels like coming home.
                    </FadeInText>
                    <FadeInText className="text-line text-xl md:text-3xl lg:text-4xl leading-relaxed">
                        And every moment with you feels like magic.
                    </FadeInText>
                </div>
            </section>

            {/* Final Message Section */}
            <section className="min-h-screen flex items-center justify-center relative px-6 py-24">
                <div className="text-center max-w-4xl mx-auto space-y-8">
                    <FadeInText className="text-line text-3xl md:text-5xl lg:text-6xl leading-tight font-medium">
                        Happy New Year, JC.
                    </FadeInText>
                    <FadeInText className="text-line text-3xl md:text-5xl lg:text-6xl leading-tight font-medium">
                        I know you secretly hate me
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed text-[#e8e0d5]">
                        But thank you for walking into my life
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed text-[#e8e0d5]">
                        and making everything feel right.
                    </FadeInText>
                    <FadeInText className="text-line text-2xl md:text-4xl lg:text-5xl leading-relaxed text-[#e8e0d5]">
                        I choose you — today, tomorrow, and always.
                    </FadeInText>
                </div>
            </section>

            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap');

        .reveal-section {
          perspective: 1000px;
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(240, 235, 227, 0.2);
          border-radius: 50%;
          animation: float-particle linear infinite;
        }

        @keyframes float-particle {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) scale(1); opacity: 0; }
        }

        @keyframes float {
          0%, 100% { opacity: 0.3; transform: translateX(-50%) translateY(0); }
          50% { opacity: 0.7; transform: translateX(-50%) translateY(12px); }
        }

        .animate-float { animation: float 3s ease-in-out infinite; }

        .glow-text {
          text-shadow: 0 0 80px rgba(240, 235, 227, 0.25),
                       0 0 120px rgba(240, 235, 227, 0.15);
        }

        .heart-pulse {
          animation: heart-beat 2.2s ease-in-out infinite;
        }

        @keyframes heart-beat {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.2); opacity: 1; }
        }

        ::selection {
          background: rgba(240, 235, 227, 0.2);
        }
      `}</style>
        </div>
    );
}

export default Index;
