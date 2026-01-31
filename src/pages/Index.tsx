import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import OnboardingTour from "@/components/OnboardingTour";
import Footer from "@/components/Footer";
import WaitlistDialog from "@/components/WaitlistDialog";
import { MainLayout } from "@/components/MainLayout";
import {
    Hand,
    Mic,
    Eye,
    Globe,
    MessageCircle,
    Cpu,
    Zap,
    Shield,
    Star,
    Sparkles,
    User,
    ArrowUpRight,
    Activity,
    Layers,
    Smile,
    Rocket,
    Gamepad2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { VelocityScroll } from "@/components/VelocityScroll";
import ParallaxGallery from "@/components/ParallaxGallery";

const Index = () => {
    const navigate = useNavigate();
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [showWaitlist, setShowWaitlist] = useState(false);

    const { scrollYProgress } = useScroll();
    const heroRotate = useTransform(scrollYProgress, [0, 0.2], [0, 10]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    useEffect(() => {
        const onboardingCompleted = localStorage.getItem("onboarding_completed");
        if (!onboardingCompleted) {
            setShowOnboarding(true);
        }
    }, [navigate]);

    const handleOnboardingComplete = () => {
        setShowOnboarding(false);
        navigate("/training");
    };

    // Performance-optimized animation variants
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 }
    };

    return (
        <MainLayout>
            <AnimatePresence>
                {showOnboarding && <OnboardingTour onComplete={handleOnboardingComplete} />}
            </AnimatePresence>
            <WaitlistDialog open={showWaitlist} onOpenChange={setShowWaitlist} />

            {/* 1. HERO SECTION */}
            <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-20 overflow-hidden px-4">
                <div className="container-wide relative z-10">
                    <div className="flex flex-col items-center text-center space-y-8 md:space-y-12">


                        <div className="space-y-6">
                            <motion.h1
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="text-5xl md:text-[120px] font-black uppercase tracking-tighter leading-[0.85] text-black"
                            >
                                Touch Less. <br />
                                <span className="text-[#A7F3D0] text-shadow-neo italic">Do More.</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg md:text-2xl font-bold text-black/60 max-w-2xl mx-auto"
                            >
                                The intuitively satisfying interface for your computer. Command your digital world with just a wave of your hand.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-6 md:gap-8 pt-8 w-full sm:w-auto"
                        >
                            <button
                                className="neo-btn bg-[#A7F3D0] text-lg md:text-xl px-12 h-16 md:h-20 w-full sm:w-auto"
                                onClick={() => setShowWaitlist(true)}
                            >
                                Waitlist
                            </button>
                            <button
                                className="neo-btn bg-[#C7D2FE] text-lg md:text-xl px-12 h-16 md:h-20 w-full sm:w-auto"
                                onClick={() => navigate("/studio")}
                            >
                                Studio
                            </button>
                        </motion.div>
                    </div>
                </div>

                {/* Simplified Floating Shape */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 -left-20 w-64 h-64 bg-accent/10 rounded-[4rem] border-[3px] border-black hidden lg:block pointer-events-none"
                    style={{ willChange: "transform" }}
                />
            </section>

            {/* 2. MARQUEE BANNER - VELOCITY SCROLL */}
            {/* 2. MARQUEE BANNER - VELOCITY SCROLL */}
            <div className="relative py-6 md:py-8 border-y-[3px] border-black overflow-hidden z-20">
                <div className="absolute inset-0 bg-cover bg-center opacity-90" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop')" }} />
                <div className="absolute inset-0 bg-black/50" />
                <VelocityScroll baseVelocity={0.5} className="text-white relative z-10">
                    <span className="text-4xl md:text-8xl font-black uppercase tracking-tighter italic mx-8">No Mouse Needed ✦ </span>
                    <span className="text-4xl md:text-8xl font-black uppercase tracking-tighter text-outline-white text-transparent mx-8">Magic in Every Finger ✦ </span>
                    <span className="text-4xl md:text-8xl font-black uppercase tracking-tighter italic text-[#A7F3D0] mx-8">Touch Less Do More ✦ </span>
                </VelocityScroll>
            </div>

            {/* 3. FEATURE SECTION */}
            <section className="py-20 md:py-32 relative px-4 bg-white/50">
                <div className="container-wide">
                    <motion.div {...fadeInUp} className="text-left mb-16 md:mb-20 space-y-4">
                        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">Cool Stuff It Does</h2>
                        <div className="w-24 md:w-40 h-3 md:h-4 bg-primary border-[3px] border-black" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {[
                            {
                                icon: Hand,
                                title: "Wave Control",
                                desc: "Scroll, click, and drag just by moving your hand in the air. Natural and fluid.",
                                color: "bg-[#A7F3D0]"
                            },
                            {
                                icon: Mic,
                                title: "Whisper Sync",
                                desc: "Your computer listens to your quietest commands for seamless interaction.",
                                color: "bg-[#C7D2FE]"
                            },
                            {
                                icon: Eye,
                                title: "Gaze Focus",
                                desc: "Move the cursor with your eyes alone. Precision at a glance.",
                                color: "bg-[#FFD1B3]"
                            },
                            {
                                icon: Gamepad2,
                                title: "Pro Gaming",
                                desc: "Level up your gaming setup with hands-free macro triggers.",
                                color: "bg-[#FDE68A]"
                            },
                            {
                                icon: Shield,
                                title: "Privacy First",
                                desc: "Everything happens on your device. Local processing, no data leaks.",
                                color: "bg-[#FCA5A5]"
                            },
                            {
                                icon: Sparkles,
                                title: "Pure Delight",
                                desc: "Zero-latency feeling that makes technology feel like an extension of you.",
                                color: "bg-[#D1FAE5]"
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                {...fadeInUp}
                                transition={{ delay: idx * 0.05, duration: 0.4 }}
                                whileHover={{ scale: 1.02, rotate: 1 }}
                                className={`neo-card p-8 md:p-10 space-y-6 md:space-y-8 ${feature.color} cursor-default`}
                            >
                                <div className="w-14 h-14 md:w-16 md:h-16 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_#000]">
                                    <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-black" strokeWidth={3} />
                                </div>
                                <div className="space-y-2 md:space-y-4">
                                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight">{feature.title}</h3>
                                    <p className="text-base md:text-lg font-bold text-black/70 italic leading-snug">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. STATS SECTION (Toned Down) */}
            {/* 4. STATS SECTION (Toned Down) */}
            <section className="py-20 md:py-32 text-white px-4 border-y-[3px] border-black overflow-hidden relative">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')" }} />
                <div className="absolute inset-0 bg-black/80" />
                <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />
                <div className="container-wide relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
                        {[
                            { label: "Beta Users", value: "250+", color: "bg-[#A7F3D0]" },
                            { label: "Accuracy", value: "95%", color: "bg-[#FFD1B3]" },
                            { label: "Latency", value: "15ms", color: "bg-[#C7D2FE]" },
                            { label: "Uptime", value: "99%", color: "bg-[#FDE68A]" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`neo-card p-8 md:p-10 ${stat.color} text-black rotate-${i % 2 === 0 ? '1' : '-1'}`}
                            >
                                <span className="block text-5xl md:text-6xl font-black mb-1 md:mb-2 italic uppercase tracking-tighter">{stat.value}</span>
                                <span className="text-xs md:text-sm font-black uppercase text-black/40 tracking-wider font-mono">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEW PARALLAX GALLERY SECTION */}
            <ParallaxGallery />

            {/* 5. THE CORE OF THE WAVE: HIERARCHICAL BENTO */}
            <section className="py-20 md:py-32 overflow-hidden px-4 relative bg-[#fdfcf0]">
                <div className="container-wide">
                    <motion.div {...fadeInUp} className="text-left mb-16 md:mb-20 space-y-4">
                        <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                            The Core <br /> of the <span className="text-primary italic">Wave</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-6 md:h-[900px]">
                        {/* NEURAL ENGINE (GRAND PANEL) */}
                        <motion.div
                            {...fadeInUp}
                            whileHover={{ scale: 0.995 }}
                            className="md:col-span-8 md:row-span-4 neo-card bg-white p-8 md:p-12 relative overflow-hidden group flex flex-col justify-between border-black"
                        >
                            <div className="absolute top-0 right-0 p-8">
                                <Cpu className="w-16 h-16 md:w-32 md:h-32 text-black opacity-5 group-hover:opacity-10 transition-all duration-1000 group-hover:rotate-90 pointer-events-none" />
                            </div>

                            <div className="space-y-6 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
                                    <span className="font-mono text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-black/40 text-shadow-none">Core_Processor_Active</span>
                                </div>
                                <h3 className="text-3xl md:text-6xl font-black leading-[0.95] tracking-tighter uppercase max-w-2xl">
                                    A <span className="bg-primary/30 px-2 italic">Neural Network</span> that lives on your hardware.
                                </h3>
                                <p className="text-lg md:text-xl font-bold text-black/50 italic max-w-lg leading-snug">
                                    Proprietary algorithms translate raw vision data into semantic commands using local processing.
                                </p>
                            </div>

                            {/* Waveform Visualization (Simplified for Performance) */}
                            <div className="mt-8 md:mt-0 h-40 md:h-60 bg-black rounded-[2rem] p-6 relative overflow-hidden border-[4px] border-black shadow-[8px_8px_0px_#A7F3D0]">
                                <div className="flex items-end justify-center gap-1.5 h-full">
                                    {[...Array(20)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{
                                                height: ["20%", "70%", "30%"]
                                            }}
                                            transition={{
                                                duration: 1.5 + Math.random(),
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: i * 0.05
                                            }}
                                            className="w-1 md:w-2 bg-primary group-hover:bg-white transition-colors duration-500 rounded-t-full"
                                            style={{ willChange: "height" }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* STATS & PRIVACY CARDS */}
                        <motion.div
                            {...fadeInUp}
                            transition={{ delay: 0.1 }}
                            whileHover={{ rotate: 1, scale: 1.02 }}
                            className="md:col-span-4 md:row-span-2 neo-card bg-[#C7D2FE] p-8 flex flex-col justify-between border-black"
                        >
                            <Zap className="w-10 h-10 text-black shrink-0" strokeWidth={3} />
                            <div>
                                <span className="text-6xl font-black italic tracking-tighter leading-none">15ms</span>
                                <p className="text-[10px] font-black uppercase tracking-widest text-black/50 mt-2">Target Latency</p>
                            </div>
                        </motion.div>

                        <motion.div
                            {...fadeInUp}
                            transition={{ delay: 0.2 }}
                            whileHover={{ rotate: -1, scale: 1.02 }}
                            className="md:col-span-4 md:row-span-2 neo-card bg-[#FFD1B3] p-8 flex flex-col justify-between border-black"
                        >
                            <Shield className="w-10 h-10 text-black shrink-0" strokeWidth={3} />
                            <div className="space-y-4">
                                <h4 className="text-2xl font-black uppercase leading-tight tracking-tighter">Zero-Cloud Ecosystem</h4>
                                <p className="text-sm font-bold opacity-60 italic leading-tight">Your data stays on the edge. No servers. No risks.</p>
                            </div>
                        </motion.div>

                        {/* SUB-GRID (NESTED) */}
                        <div className="md:col-span-4 md:row-span-2 grid grid-cols-2 gap-4">
                            {[
                                { icon: Globe, label: "WEB_PROTO", bg: "bg-[#A7F3D0]" },
                                { icon: MessageCircle, label: "COMM_SYNC", bg: "bg-[#FDE68A]" },
                                { icon: Layers, label: "OS_ROOT", bg: "bg-[#D1FAE5]" },
                                { icon: Activity, label: "BIO_FEED", bg: "bg-white" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...fadeInUp}
                                    transition={{ delay: 0.3 + i * 0.05 }}
                                    whileHover={{ y: -4, scale: 0.98 }}
                                    className={`${item.bg} border-[3px] border-black p-4 rounded-3xl flex flex-col items-center justify-center text-center shadow-[4px_4px_0px_#000] group cursor-pointer`}
                                >
                                    <item.icon className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" strokeWidth={3} />
                                    <span className="text-[8px] font-black tracking-tighter uppercase">{item.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* STATUS BAR (HORIZONTAL SPAN) */}
                        <motion.div
                            {...fadeInUp}
                            transition={{ delay: 0.4 }}
                            className="md:col-span-8 md:row-span-2 neo-card bg-black text-white p-8 overflow-hidden relative"
                        >
                            <div className="absolute inset-0 opacity-10 pointer-events-none">
                                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_#fff_1px,_transparent_1px)] bg-[size:20px_20px]" />
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 h-full relative z-10">
                                <div className="space-y-2 text-center md:text-left">
                                    <h4 className="text-3xl font-black uppercase italic tracking-tighter text-primary">Cross-Platform Flow</h4>
                                    <p className="text-sm font-bold text-white/40 italic">One gesture to rule every application.</p>
                                </div>
                                <div className="flex gap-6 items-center">
                                    <div className="w-16 h-16 rounded-full border-[2px] border-dashed border-white/20 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full border-[2px] border-primary flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="text-[10px] font-black text-primary uppercase mb-1">Status: Beta</div>
                                        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                animate={{ x: ["-100%", "100%"] }}
                                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                                className="w-1/2 h-full bg-white opacity-40"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 6. HOW IT WORKS */}
            <section className="py-20 md:py-32 bg-[#C7D2FE]/20 px-4">
                <div className="container-wide">
                    <div className="flex flex-col lg:flex-row gap-16 md:gap-20 items-center">
                        <motion.div {...fadeInUp} className="lg:w-1/2 space-y-10">
                            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                                How It <br /> <span className="underline decoration-[#A7F3D0] decoration-8 underline-offset-4">Works</span>
                            </h2>
                            <ul className="space-y-8">
                                {[
                                    { step: "01", text: "Download the lightweight bridge application." },
                                    { step: "02", text: "Calibrate your camera in just a few seconds." },
                                    { step: "03", text: "Start commanding your workspace with ease." }
                                ].map((item, i) => (
                                    <motion.li
                                        key={i}
                                        whileHover={{ x: 10 }}
                                        className="flex items-center gap-6 group"
                                    >
                                        <span className="text-3xl md:text-5xl font-black italic text-[#FFD1B3] text-shadow-neo group-hover:text-primary transition-colors">{item.step}</span>
                                        <p className="text-xl md:text-2xl font-black tracking-tight">{item.text}</p>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="lg:w-1/2 w-full">
                            <div className="neo-card bg-white p-2 md:p-4 rotate-3 shadow-[12px_12px_0px_#000]">
                                <div className="aspect-video bg-dot-pattern rounded-xl flex items-center justify-center p-8 md:p-12 overflow-hidden relative">
                                    <div className="absolute inset-x-0 top-0 h-8 bg-black/10 flex items-center px-4 gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-400" />
                                        <div className="w-2 h-2 rounded-full bg-yellow-400" />
                                        <div className="w-2 h-2 rounded-full bg-green-400" />
                                    </div>
                                    <Smile className="w-24 h-24 md:w-32 md:h-32 text-[#FFD1B3] animate-float pointer-events-none" strokeWidth={3} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 7. TESTIMONIALS */}
            <section className="py-20 md:py-32 px-4 bg-white">
                <div className="container-wide text-center">
                    <motion.h2 {...fadeInUp} className="text-4xl md:text-8xl font-black uppercase italic tracking-tighter text-shadow-neo text-[#FFD1B3] leading-none mb-16 md:mb-24">What Users Say</motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                        {[
                            { name: "Alex Rivers", text: "This is the future of productivity. I haven't touched my mouse in days!", color: "bg-[#A7F3D0]" },
                            { name: "Sarah Moon", text: "The eye-tracking is like a superpower. Perfect for efficient multitasking!", color: "bg-[#C7D2FE]" },
                            { name: "Jake Wilder", text: "It's seamless. Controlling media while working feels completely natural now.", color: "bg-[#FDE68A]" }
                        ].map((testimonial, i) => (
                            <motion.div
                                key={i}
                                {...fadeInUp}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -10 }}
                                className={`neo-card p-8 md:p-12 ${testimonial.color} shadow-[8px_8px_0px_#000] cursor-default`}
                            >
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, j) => <Star key={j} className="text-black w-5 h-5 md:w-6 md:h-6 fill-current" />)}
                                </div>
                                <p className="text-xl md:text-2xl font-black leading-tight italic mb-8 md:mb-10 text-left">"{testimonial.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white border-[3px] border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_#000]">
                                        <User className="w-5 h-5 md:w-6 md:h-6" />
                                    </div>
                                    <span className="font-black uppercase text-xs md:text-sm tracking-widest">{testimonial.name}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. GLOBAL IMPACT & VISION */}
            <section className="py-24 md:py-40 bg-[#fdfcf0] relative overflow-hidden px-4">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
                <div className="container-wide relative z-10">
                    <div className="text-center space-y-6 md:space-y-8 mb-20 md:mb-32">
                        <h2 className="text-5xl md:text-[120px] font-black uppercase tracking-tighter leading-none italic">
                            Global <span className="text-primary text-shadow-neo">Vision</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div className="space-y-6">
                                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Beyond Borders</h3>
                                <p className="text-xl font-bold text-black/60 italic leading-relaxed">
                                    We are building a world where technology understands you, not the other way around. From classrooms effectively using gesture control to surgical theaters requiring sterile interaction.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="neo-card bg-white p-6 shadow-[6px_6px_0px_#000] rotate-[-2deg]">
                                    <h4 className="text-4xl font-black text-primary mb-2">Beta</h4>
                                    <p className="font-bold text-sm uppercase tracking-widest opacity-60">Current Status</p>
                                </div>
                                <div className="neo-card bg-[#A7F3D0] p-6 shadow-[6px_6px_0px_#000] rotate-[2deg]">
                                    <h4 className="text-4xl font-black text-black mb-2">1</h4>
                                    <p className="font-bold text-sm uppercase tracking-widest opacity-60">Goal: Simplicity</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square bg-black rounded-full border-[6px] border-black overflow-hidden relative shadow-[20px_20px_0px_#C7D2FE]">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="w-full h-full border-[2px] border-dashed border-white/20 rounded-full"
                                    />
                                    <Globe className="w-32 h-32 text-white absolute animate-pulse" strokeWidth={1} />
                                </div>

                                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center w-full px-8">
                                    <p className="text-white font-black uppercase tracking-widest text-xs mb-2">System Status</p>
                                    <p className="text-accent text-2xl font-black italic">ONLINE // WORLDWIDE</p>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 -right-10 bg-white p-4 border-[3px] border-black shadow-[8px_8px_0px_#000] rotate-12 hidden md:block"
                            >
                                <Rocket className="w-8 h-8 text-black" />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 9. FINAL MAJESTIC CTA */}
            <section className="py-32 md:py-48 relative overflow-hidden bg-[#A7F3D0] px-4 border-t-[3px] border-black">
                <div className="absolute inset-0 bg-pastel-grid opacity-20 pointer-events-none" />

                <div className="container-wide relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center space-y-12 md:space-y-20 bg-white border-[4px] md:border-[6px] border-black p-8 md:p-24 rounded-[3rem] md:rounded-[4rem] shadow-[20px_20px_0px_#000] rotate-[-1deg] max-w-6xl mx-auto"
                    >
                        <div className="space-y-6">
                            <h2 className="text-5xl md:text-[130px] font-black uppercase tracking-tighter leading-[0.8] italic mt-6">
                                Ready to <br />
                                <span className="text-shadow-neo text-accent underline decoration-black decoration-[12px] md:decoration-[20px] underline-offset-8 md:underline-offset-[15px]">Vanish?</span>
                            </h2>
                        </div>

                        <p className="text-xl md:text-4xl font-black text-black/40 italic max-w-4xl tracking-tight leading-snug">
                            Experience the weirdly wonderful way to control your digital world. Magic is just a gesture away.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 md:gap-10 w-full max-w-5xl justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05, rotate: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="neo-btn bg-accent text-xl md:text-3xl py-6 md:py-10 shadow-[10px_10px_0px_#000] border-black font-black flex items-center justify-center gap-4 px-8 md:px-16"
                                onClick={() => setShowWaitlist(true)}
                            >
                                Waitlist
                                <ArrowUpRight className="w-6 h-6 md:w-10 md:h-10" strokeWidth={4} />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05, rotate: 2 }}
                                whileTap={{ scale: 0.95 }}
                                className="neo-btn bg-white text-xl md:text-3xl py-6 md:py-10 shadow-[10px_10px_0px_#A7F3D0] border-black font-black flex items-center justify-center gap-4 px-8 md:px-16"
                                onClick={() => navigate("/studio")}
                            >
                                Studio
                                <Sparkles className="w-6 h-6 md:w-10 md:h-10" strokeWidth={4} />
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </MainLayout>
    );
};

export default Index;
