
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ParallaxGallery = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const rotate1 = useTransform(scrollYProgress, [0, 1], [-5, 5]);
    const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -5]);

    const images = [
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", // Cyberpunk/Tech
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2070&auto=format&fit=crop", // Abstract Flow
        "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=2070&auto=format&fit=crop", // Developer/Code
    ];

    return (
        <section ref={targetRef} className="py-32 bg-black text-white relative overflow-hidden min-h-screen flex items-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />

            <div className="container-wide relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center h-full">

                {/* Column 1 */}
                <motion.div style={{ y: y1, rotate: rotate1 }} className="space-y-8 pt-20">
                    <div className="neo-card bg-[#A7F3D0] p-4 text-black rotate-[-2deg]">
                        <h3 className="text-4xl font-black uppercase italic leading-none">Limitless<br />Control</h3>
                    </div>
                    <div className="h-[400px] w-full rounded-2xl overflow-hidden border-[3px] border-white shadow-[8px_8px_0px_#A7F3D0]">
                        <img src={images[0]} alt="Abstract" className="w-full h-full object-cover" />
                    </div>
                </motion.div>

                {/* Column 2 - Center */}
                <motion.div style={{ y: y2 }} className="space-y-8">
                    <div className="h-[500px] w-full rounded-2xl overflow-hidden border-[3px] border-white shadow-[8px_8px_0px_#C7D2FE]">
                        <img src={images[1]} alt="Abstract" className="w-full h-full object-cover" />
                    </div>
                    <div className="neo-card bg-[#C7D2FE] p-6 text-black rotate-[2deg]">
                        <p className="font-bold text-sm uppercase tracking-widest">Protocol: Vison_01</p>
                        <h3 className="text-3xl font-black uppercase mt-2">See The Unseen</h3>
                    </div>
                </motion.div>

                {/* Column 3 */}
                <motion.div style={{ y: y3, rotate: rotate2 }} className="space-y-8 pt-40">
                    <div className="h-[350px] w-full rounded-2xl overflow-hidden border-[3px] border-white shadow-[8px_8px_0px_#FDE68A]">
                        <img src={images[2]} alt="Abstract" className="w-full h-full object-cover" />
                    </div>
                    <div className="neo-card bg-[#FDE68A] p-4 text-black rotate-[-1deg]">
                        <h3 className="text-4xl font-black uppercase italic leading-none">Pure<br />Magic</h3>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ParallaxGallery;
