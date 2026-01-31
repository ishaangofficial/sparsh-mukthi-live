import { useState, useRef, useEffect } from "react";
import OBSSimulatorRealistic from "@/components/OBSSimulatorRealistic";
import GestureCanvasAdvanced from "@/components/GestureCanvasAdvanced";
import { PerformanceDashboard } from "@/components/PerformanceDashboard";
import OBSOnboarding from "@/components/OBSOnboarding";
import { MainLayout } from "@/components/MainLayout";
import { Camera, Play, Square, HelpCircle, Activity, Layout, Layers, Radio, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const Studio = () => {
  const { toast } = useToast();
  const [isActive, setIsActive] = useState(false);
  const [showMobileWarning, setShowMobileWarning] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      if (window.innerWidth < 768) {
        setShowMobileWarning(true);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const [currentGesture, setCurrentGesture] = useState<string>("None");
  const [gestureMode, setGestureMode] = useState<string>("Ready");
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);
  const [isClicking, setIsClicking] = useState(false);
  const [isRightClicking, setIsRightClicking] = useState(false);
  const [performanceMetrics, setPerformanceMetrics] = useState({
    latency: 0,
    fps: 60,
    confidence: 0,
    predictionAccuracy: 90,
    gesture: "None",
    status: "ready" as "ready" | "processing" | "error",
  });
  const [showOnboarding, setShowOnboarding] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorX(e.clientX);
      setCursorY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsActive(true);

        const hasSeen = localStorage.getItem("obs-onboarding-seen");
        if (!hasSeen) {
          setShowOnboarding(true);
        }

        toast({
          title: "Camera On!",
          description: "Wiggle your fingers to start the magic.",
        });
      }
    } catch (error) {
      console.error("Camera access denied:", error);
      toast({
        title: "Camera Error",
        description: "We need the camera to see your awesome gestures!",
        variant: "destructive"
      });
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsActive(false);
      toast({
        title: "Camera Off",
        description: "See you next time!",
      });
    }
  };

  const handleGestureDetected = (gesture: string) => {
    setCurrentGesture(gesture);
    setPerformanceMetrics(prev => ({ ...prev, gesture, status: "processing" }));

    if (gesture.includes("Click")) {
      setIsClicking(true);
      setTimeout(() => setIsClicking(false), 200);
    }

    if (gesture === "Right Click") {
      setIsRightClicking(true);
      setTimeout(() => setIsRightClicking(false), 200);
    }

    setTimeout(() => {
      setPerformanceMetrics(prev => ({ ...prev, status: "ready" }));
    }, 100);
  };

  const handleCursorMove = (x: number, y: number) => {
    setCursorX(x);
    setCursorY(y);
  };

  const handlePerformanceUpdate = (metrics: {
    latency: number;
    fps: number;
    confidence: number;
    predictionAccuracy: number;
  }) => {
    setPerformanceMetrics(prev => ({
      ...prev,
      ...metrics,
    }));
  };

  return (
    <MainLayout>
      {showMobileWarning && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neo-card bg-white p-8 max-w-sm text-center rotate-2 shadow-[8px_8px_0px_#000]">
            <div className="w-16 h-16 bg-[#FCA5A5] rounded-full border-[3px] border-black flex items-center justify-center mx-auto mb-6 shadow-[4px_4px_0px_#000]">
              <Layout className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-2xl font-black uppercase mb-4">Desktop Only</h2>
            <p className="text-black/60 font-bold mb-8">
              The Studio experience requires a larger screen and camera calibration. Please visit us on a desktop computer for the full magic.
            </p>
            <button
              onClick={() => setShowMobileWarning(false)}
              className="neo-btn bg-black text-white w-full py-4 text-sm font-black uppercase tracking-widest"
            >
              Okay, I understand
            </button>
          </div>
        </div>
      )}
      <AnimatePresence>
        {showOnboarding && (
          <OBSOnboarding
            isActive={isActive}
            currentGesture={currentGesture}
            onComplete={() => setShowOnboarding(false)}
            onSkip={() => setShowOnboarding(false)}
          />
        )}
      </AnimatePresence>

      <div className="container-wide py-12 md:py-20 pb-40 px-4 md:px-12">
        {/* FUN HEADER */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-12 md:mb-16">
          <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#A7F3D0] border-[3px] border-black rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center shadow-[4px_4px_0px_#000] rotate-[-5deg] shrink-0">
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-black animate-float" />
            </div>
            <div>
              <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-black leading-none">
                The <span className="italic underline decoration-[#C7D2FE] decoration-8">Studio</span>
              </h1>
              <p className="text-sm md:text-xl font-bold text-black/40 uppercase tracking-widest mt-1">Wizard Workshop v2.0</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4 md:gap-6">
            <button
              onClick={() => setShowOnboarding(true)}
              className="neo-btn bg-white px-6 py-3 text-xs md:text-sm flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <HelpCircle className="w-5 h-5 shrink-0" />
              HOW TO PLAY
            </button>

            {!isActive ? (
              <button onClick={startCamera} className="neo-btn bg-[#A7F3D0] px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl flex items-center justify-center gap-4 w-full sm:w-auto">
                <Play className="w-5 h-5 md:w-6 md:h-6 fill-black shrink-0" /> START MAGIC
              </button>
            ) : (
              <button onClick={stopCamera} className="neo-btn bg-[#FCA5A5] px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl flex items-center justify-center gap-4 w-full sm:w-auto">
                <Square className="w-5 h-5 md:w-6 md:h-6 fill-black shrink-0" /> STOP MAGIC
              </button>
            )}
          </div>
        </div>

        {/* MAIN STUDIO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">

          {/* SIMULATOR AREA */}
          <div className="lg:col-span-8 space-y-8 md:space-y-10">
            <div className="neo-card p-2 md:p-4 bg-white shadow-[8px_8px_0px_#000]">
              <div className="aspect-video bg-[#fdfcf0] rounded-xl md:rounded-2xl overflow-hidden relative border-[3px] border-black shadow-inner">
                <div className="absolute inset-0 bg-pastel-grid opacity-20 pointer-events-none" />

                <OBSSimulatorRealistic
                  cursorX={cursorX}
                  cursorY={cursorY}
                  isClicking={isClicking}
                  gesture={currentGesture}
                />

                {/* FUN OVERLAYS */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 neo-card bg-[#C7D2FE] px-4 md:px-6 py-1.5 md:py-2 rotate-[-2deg] shadow-[3px_3px_0px_#000]">
                  <span className="text-[10px] md:text-sm font-black uppercase">Live_Simulation</span>
                </div>
              </div>
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {[
                { label: "Latency", value: `${performanceMetrics.latency.toFixed(0)} ms`, color: "bg-[#A7F3D0]" },
                { label: "Vibe Check", value: "Excellent", color: "bg-[#FFD1B3]" },
                { label: "Precision", value: "Pixel Perfect", color: "bg-[#FDE68A]" }
              ].map((stat, i) => (
                <div key={i} className={`neo-card p-4 md:p-6 ${stat.color} text-center shadow-[4px_4px_0px_#000]`}>
                  <span className="block text-[10px] md:text-xs font-black uppercase text-black/40 mb-1">{stat.label}</span>
                  <span className="text-lg md:text-2xl font-black italic uppercase">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SENSOR PANEL */}
          <div className="lg:col-span-4 space-y-8 md:space-y-10">

            {/* CAMERA FEED */}
            <div className="neo-card p-4 md:p-6 bg-white rotate-1 shadow-[8px_8px_0px_#000]">
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h3 className="text-base md:text-lg font-black uppercase flex items-center gap-3">
                  <Camera className="w-5 h-5 md:w-6 md:h-6" /> Eye of the Wizard
                </h3>
              </div>

              <div className="relative aspect-[4/3] bg-black rounded-xl md:rounded-2xl overflow-hidden border-[3px] border-black shadow-inner">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover opacity-80"
                  style={{ transform: "scaleX(-1)" }}
                />

                {isActive && (
                  <GestureCanvasAdvanced
                    videoRef={videoRef}
                    onGestureDetected={handleGestureDetected}
                    onModeChange={setGestureMode}
                    onCursorMove={handleCursorMove}
                    onPerformanceUpdate={handlePerformanceUpdate}
                  />
                )}

                {!isActive && (
                  <div className="absolute inset-0 bg-dot-pattern flex items-center justify-center opacity-20" />
                )}
              </div>
            </div>

            {/* GESTURE LIST */}
            <div className="neo-card p-6 md:p-8 bg-[#C7D2FE] shadow-[8px_8px_0px_#000]">
              <h3 className="text-lg md:text-xl font-black uppercase mb-6 md:mb-8 underline decoration-black decoration-4">Spells Learned</h3>
              <div className="space-y-3 md:space-y-4">
                {[
                  { icon: "✋", label: "Open Palm", action: "Move Cursor" },
                  { icon: "👉", label: "Point", action: "Click" },
                  { icon: "✌️", label: "V-Sign", action: "Right Click" },
                  { icon: "✊", label: "Fist", action: "Drag & Drop" }
                ].map((item, idx) => (
                  <div key={idx} className="neo-card bg-white p-3 md:p-4 flex items-center gap-4 md:gap-6 hover:translate-x-2 transition-all cursor-pointer shadow-[4px_4px_0px_#000]">
                    <span className="text-2xl md:text-3xl shrink-0">{item.icon}</span>
                    <div className="flex-1">
                      <span className="block font-black uppercase text-[10px] md:text-sm leading-tight">{item.label}</span>
                      <span className="block text-[10px] font-bold text-black/40 italic leading-tight">{item.action}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Studio;