import { useState, useRef, useEffect, useCallback } from "react";
import GestureCanvasAdvanced from "@/components/GestureCanvasAdvanced";
import { MainLayout } from "@/components/MainLayout";
import { Camera, CheckCircle2, ArrowRight, Trophy, Target, Play, ShieldAlert, Activity, Sparkles, Smile } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Training = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [detectedGesture, setDetectedGesture] = useState<string>("None");
  const [progress, setProgress] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const [gestureStartTime, setGestureStartTime] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [allCompleted, setAllCompleted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef({ currentProgress: 0, lastUpdate: 0, animationFrame: null as number | null });

  const trainingSteps = [
    {
      title: "Open Palm",
      gesture: "Open Palm",
      instruction: "Spread your fingers wide like a star!",
      details: "This gesture lets you toggle recording on and off.",
      icon: "✋",
      requiredDuration: 4000,
      requiredCount: 1,
      type: "duration",
      color: "bg-[#A7F3D0]"
    },
    {
      title: "Index Point",
      gesture: "Point",
      instruction: "Point your finger at the screen.",
      details: "Use this to mute and unmute your audio quickly.",
      icon: "👉",
      requiredDuration: 4000,
      requiredCount: 1,
      type: "duration",
      color: "bg-[#C7D2FE]"
    },
    {
      title: "The L-Shape",
      gesture: "L-Shape",
      instruction: "Make an L-shape with your hand.",
      details: "A quick way to jump between different scenes.",
      icon: "🔲",
      requiredDuration: 0,
      requiredCount: 3,
      type: "count",
      color: "bg-[#FFD1B3]"
    },
    {
      title: "OK Sign",
      gesture: "OK Sign",
      instruction: "Make a circle with your thumb and index.",
      details: "Perfect for initializing your global streams.",
      icon: "👌",
      requiredDuration: 0,
      requiredCount: 3,
      type: "count",
      color: "bg-[#FDE68A]"
    },
  ];

  const currentTraining = trainingSteps[currentStep];

  const handleSuccess = useCallback(() => {
    if (showSuccess) return;

    setShowSuccess(true);
    progressRef.current.currentProgress = 100;
    setProgress(100);

    toast({
      title: "Magic Mastered!",
      description: `You've learned the ${currentTraining.title} spell!`,
    });

    setTimeout(() => {
      setShowSuccess(false);
      if (currentStep < trainingSteps.length - 1) {
        setCurrentStep(prev => prev + 1);
        setProgress(0);
        progressRef.current.currentProgress = 0;
        setSuccessCount(0);
        setGestureStartTime(null);
      } else {
        setAllCompleted(true);
      }
    }, 2000);
  }, [currentTraining, currentStep, showSuccess, toast]);

  useEffect(() => {
    if (!isActive) return;

    const updateProgress = () => {
      const now = performance.now();
      progressRef.current.lastUpdate = now;

      if (currentTraining.type === "duration") {
        if (gestureStartTime !== null) {
          const elapsed = Date.now() - gestureStartTime;
          const exactProgress = Math.min((elapsed / currentTraining.requiredDuration) * 100, 100);

          const diff = exactProgress - progressRef.current.currentProgress;
          progressRef.current.currentProgress += diff * 0.25;
          progressRef.current.currentProgress = Math.max(0, Math.min(100, progressRef.current.currentProgress));

          const roundedProgress = Math.round(progressRef.current.currentProgress * 10) / 10;
          setProgress(roundedProgress);

          if (exactProgress >= 99.9 && !showSuccess) {
            progressRef.current.currentProgress = 100;
            setProgress(100);
            handleSuccess();
            return;
          }
        } else {
          if (progressRef.current.currentProgress > 0) {
            progressRef.current.currentProgress = Math.max(0, progressRef.current.currentProgress - 2);
            const roundedProgress = Math.round(progressRef.current.currentProgress * 10) / 10;
            setProgress(roundedProgress);
          }
        }
      }

      progressRef.current.animationFrame = requestAnimationFrame(updateProgress);
    };

    progressRef.current.lastUpdate = performance.now();
    progressRef.current.animationFrame = requestAnimationFrame(updateProgress);

    return () => {
      if (progressRef.current.animationFrame) {
        cancelAnimationFrame(progressRef.current.animationFrame);
      }
    };
  }, [isActive, gestureStartTime, currentTraining, showSuccess, handleSuccess]);

  useEffect(() => {
    const expectedGesture = currentTraining.gesture;
    const matchesGesture = detectedGesture !== "None" && detectedGesture.includes(expectedGesture.split(" ")[0]);

    if (matchesGesture) {
      if (currentTraining.type === "duration") {
        if (gestureStartTime === null) {
          const savedProgress = progressRef.current.currentProgress;
          const savedTime = (savedProgress / 100) * currentTraining.requiredDuration;
          setGestureStartTime(Date.now() - savedTime);
        }
      } else {
        if (gestureStartTime === null) {
          setGestureStartTime(Date.now());
          const newCount = successCount + 1;
          setSuccessCount(newCount);
          const newProgress = (newCount / currentTraining.requiredCount) * 100;
          progressRef.current.currentProgress = newProgress;
          setProgress(newProgress);

          if (newCount >= currentTraining.requiredCount && !showSuccess) {
            handleSuccess();
          }
        }
      }
    } else {
      if (currentTraining.type === "duration" && gestureStartTime !== null) {
        const elapsed = Date.now() - gestureStartTime;
        const currentProgress = Math.min((elapsed / currentTraining.requiredDuration) * 100, 100);
        progressRef.current.currentProgress = currentProgress;
        setProgress(Math.round(currentProgress * 10) / 10);
      }
      setGestureStartTime(null);
    }
  }, [detectedGesture, currentTraining, gestureStartTime, successCount, showSuccess, handleSuccess]);

  useEffect(() => {
    if (currentTraining.type === "count" && gestureStartTime !== null) {
      const timeout = setTimeout(() => {
        setGestureStartTime(null);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [gestureStartTime, currentTraining]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsActive(true);
        toast({
          title: "Camera Ready!",
          description: "Let's see those moves!",
        });
      }
    } catch (error) {
      console.error("Camera access denied:", error);
      toast({
        title: "Camera Failed",
        description: "We can't see your magic gestures!",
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
    }
  };

  if (allCompleted) {
    return (
      <MainLayout>
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ rotate: -5, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            className="neo-card bg-[#A7F3D0] p-16 text-center max-w-2xl w-full"
          >
            <div className="mb-10 relative inline-block">
              <Trophy className="w-40 h-40 text-black animate-bounce" strokeWidth={3} />
            </div>

            <h1 className="text-6xl font-black mb-6 uppercase tracking-tighter">You're a <span className="underline decoration-white decoration-8">Wizard!</span></h1>
            <p className="text-xl font-bold text-black/60 mb-12">
              Calibration complete. You've mastered all the basic moves. Time to take your skills to the Studio!
            </p>

            <button onClick={() => navigate("/studio")} className="neo-btn bg-white text-xl px-12 py-6">
              GO TO STUDIO
              <ArrowRight className="ml-3 w-8 h-8 inline" strokeWidth={3} />
            </button>
          </motion.div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-wide py-20 pb-40 px-4">

        {/* FUN HEADER */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-20 gap-12 text-center lg:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
              <div className="bg-[#FFD1B3] border-[3px] border-black px-4 py-1 rounded-full shadow-[4px_4px_0px_#000] rotate-[-2deg]">
                <span className="text-xs font-black uppercase tracking-widest">Training Camp</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-black" />
              <span className="text-xs font-black uppercase tracking-widest text-black/30">Module 0{currentStep + 1}</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-black leading-[0.8]">
              Skill <span className="italic text-[#A7F3D0] text-shadow-neo">Boost</span>
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-4 bg-white border-[3px] border-black p-4 rounded-[2rem] shadow-[8px_8px_0px_#000]">
            {trainingSteps.map((_, idx) => (
              <motion.div
                key={idx}
                className={`h-4 w-12 md:w-24 rounded-full border-[3px] border-black transition-all duration-500 ${idx < currentStep ? 'bg-[#A7F3D0]' :
                  idx === currentStep ? 'bg-white' :
                    'bg-black/5'
                  }`}
                animate={idx === currentStep ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* INSTRUCTION CARD */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-10">
            <div className={`neo-card p-12 relative overflow-hidden ${currentTraining.color}`}>
              <div className="absolute top-[-10%] right-[-10%] w-40 h-40 border-[3px] border-black rounded-full opacity-10" />

              <div className="text-center mb-12">
                <motion.div
                  animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-[140px] mb-8 select-none"
                >
                  {currentTraining.icon}
                </motion.div>
                <h2 className="text-5xl font-black text-black uppercase tracking-tighter mb-4">{currentTraining.title}</h2>
                <div className={`inline-flex items-center gap-4 px-8 py-3 rounded-xl border-[3px] border-black bg-white shadow-[4px_4px_0px_#000]`}>
                  <Smile className={`w-6 h-6 text-black ${isActive ? 'animate-bounce' : ''}`} />
                  <span className={`text-xs font-black uppercase tracking-widest`}>
                    {showSuccess ? "NICE WORK!" : isActive ? "READY WHEN YOU ARE" : "WAKE UP CAMERA"}
                  </span>
                </div>
              </div>

              <div className="neo-card bg-white p-8 mb-12 space-y-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-black" strokeWidth={3} />
                  <span className="text-xs font-black uppercase tracking-widest">Goal</span>
                </div>
                <p className="text-2xl font-black italic tracking-tight">{currentTraining.instruction}</p>
                <p className="text-black/60 font-bold leading-snug">{currentTraining.details}</p>
              </div>

              {/* PROGRESS BAR */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest">Magic Level</span>
                  <span className="text-3xl font-black italic">{Math.round(progress)}%</span>
                </div>

                <div className="h-10 bg-black/10 rounded-2xl border-[3px] border-black overflow-hidden relative">
                  <motion.div
                    className="h-full bg-white border-r-[3px] border-black"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">Loading_Vibes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="neo-card p-10 bg-[#FFD1B3] rotate-1">
              <div className="flex items-center gap-4 mb-6">
                <ShieldAlert className="w-6 h-6 text-black" strokeWidth={3} />
                <h3 className="text-sm font-black uppercase tracking-widest">Tips for Wizards</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Bright light makes the magic work better! ☀️",
                  "Keep your hand clearly in the box. 📦",
                  "Be bold and clear with your moves! 💃"
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-4 text-lg font-black italic">
                    <Sparkles className="w-5 h-5 mt-1 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CAMERA FEED */}
          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-12">
            <div className="neo-card p-4 bg-white shadow-[12px_12px_0px_#000]">
              <div className="relative bg-[#fdfcf0] rounded-[2rem] overflow-hidden aspect-[4/3] border-[3px] border-black">
                <div className="absolute inset-0 bg-dot-pattern opacity-10" />

                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover grayscale-[0.2]"
                  style={{ transform: "scaleX(-1)" }}
                />

                {/* FUN OVERLAY */}
                <div className="absolute top-8 left-8 z-20 flex items-center gap-4">
                  <div className="bg-white border-[3px] border-black p-3 rounded-xl shadow-[4px_4px_0px_#000]">
                    <Camera className="w-6 h-6 text-black" />
                  </div>
                </div>

                <div className="absolute top-8 right-8 z-20">
                  {!isActive ? (
                    <button onClick={startCamera} className="neo-btn bg-[#A7F3D0] px-8 h-14">
                      <Play className="w-4 h-4 mr-2 inline fill-black" strokeWidth={3} /> Wake Up
                    </button>
                  ) : (
                    <button onClick={stopCamera} className="neo-btn bg-[#FCA5A5] px-8 h-14 text-xs">
                      Sleep
                    </button>
                  )}
                </div>

                {isActive && (
                  <GestureCanvasAdvanced
                    videoRef={videoRef}
                    onGestureDetected={setDetectedGesture}
                    onModeChange={() => { }}
                  />
                )}

                {!isActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-sm">
                    <Activity className="w-20 h-20 mb-6 text-black/10 animate-pulse" />
                    <p className="font-black text-xs tracking-[0.4em] text-black/20 uppercase italic">Camera Standby</p>
                  </div>
                )}

                <AnimatePresence>
                  {isActive && detectedGesture !== "None" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white border-[3px] border-black px-10 py-4 rounded-2xl shadow-[6px_6px_0px_#000]"
                    >
                      <div className="flex items-center gap-4">
                        <Sparkles className="w-6 h-6 text-[#FDE68A]" fill="currentColor" />
                        <div>
                          <p className="text-[10px] font-black text-black/20 uppercase tracking-widest">I See...</p>
                          <p className="text-xl font-black text-black tracking-widest uppercase italic">{detectedGesture}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-[#A7F3D0]/40 backdrop-blur-md flex items-center justify-center z-50 p-10"
                  >
                    <div className="neo-card bg-white p-12 text-center max-w-sm w-full">
                      <CheckCircle2 className="w-24 h-24 text-black mx-auto mb-6 animate-bounce" strokeWidth={3} />
                      <p className="text-4xl font-black text-black uppercase tracking-tighter leading-none italic">Verified!</p>
                      <p className="text-xs font-black uppercase tracking-widest text-black/30 mt-4">Pure Magic Secure</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Training;
