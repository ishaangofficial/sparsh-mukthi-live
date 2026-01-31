import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Hand,
    Pointer,
    LayoutGrid,
    CircleDot,
    CheckCircle2,
    ArrowRight,
    X
} from "lucide-react";

interface Step {
    id: number;
    gesture: string;
    icon: React.ReactNode;
    description: string;
    action: string;
    completed: boolean;
}

interface OBSOnboardingProps {
    isActive: boolean;
    currentGesture: string;
    onComplete: () => void;
    onSkip: () => void;
}

const OBSOnboarding = ({ isActive, currentGesture, onComplete, onSkip }: OBSOnboardingProps) => {
    const [steps, setSteps] = useState<Step[]>([
        {
            id: 1,
            gesture: "Open Palm",
            icon: <Hand className="w-6 h-6" />,
            description: "Show open palm with all fingers extended",
            action: "Start/Stop Recording",
            completed: false,
        },
        {
            id: 2,
            gesture: "Point",
            icon: <Pointer className="w-6 h-6" />,
            description: "Point with index finger, others down",
            action: "Mute/Unmute Microphone",
            completed: false,
        },
        {
            id: 3,
            gesture: "L-Shape",
            icon: <LayoutGrid className="w-6 h-6" />,
            description: "Form L with thumb and index finger",
            action: "Switch to Next Scene",
            completed: false,
        },
        {
            id: 4,
            gesture: "OK Sign",
            icon: <CircleDot className="w-6 h-6" />,
            description: "Form circle with thumb and index, others up",
            action: "Start/Stop Streaming",
            completed: false,
        }
    ]);

    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    useEffect(() => {
        if (currentGesture === "None" || currentGesture === "") return;

        setSteps(prev =>
            prev.map(step => {
                if (step.gesture === currentGesture && !step.completed) {
                    return { ...step, completed: true };
                }
                return step;
            })
        );

        const completedIndex = steps.findIndex(s => s.gesture === currentGesture);
        if (completedIndex !== -1 && completedIndex === currentStepIndex) {
            setTimeout(() => {
                if (currentStepIndex < steps.length - 1) {
                    setCurrentStepIndex(prev => prev + 1);
                }
            }, 1500);
        }
    }, [currentGesture]);

    const progress = (steps.filter(s => s.completed).length / steps.length) * 100;
    const currentStep = steps[currentStepIndex];

    // Auto-complete if all steps are done
    useEffect(() => {
        if (progress === 100) {
            setTimeout(() => {
                onComplete();
            }, 3000);
        }
    }, [progress, onComplete]);

    return (
        <div className="fixed top-20 right-6 z-50 w-96 animate-slide-in">
            <div className="bg-[#FDE68A] border-[3px] border-black p-6 rounded-2xl shadow-[8px_8px_0px_#000000]">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white border-[3px] border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_#000]">
                            <Hand className="w-5 h-5 text-black" strokeWidth={3} />
                        </div>
                        <h3 className="font-black text-xl uppercase tracking-tighter">Tutorial</h3>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onSkip}
                        className="h-9 w-9 border-[3px] border-transparent hover:border-black hover:bg-white rounded-lg transition-all"
                    >
                        <X className="w-6 h-6 text-black" strokeWidth={3} />
                    </Button>
                </div>

                {/* Progress */}
                <div className="mb-6 space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-widest text-black/60">
                            Progress
                        </span>
                        <span className="text-xs font-black bg-black text-white px-2 py-0.5 rounded-md">
                            {Math.round(progress)}%
                        </span>
                    </div>
                    <div className="h-4 w-full bg-white border-[3px] border-black rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#A7F3D0] transition-all duration-300 ease-out border-r-[3px] border-black"
                            style={{ width: `${Math.max(5, progress)}%` }}
                        />
                    </div>
                </div>

                {/* Current Active Step */}
                <div className={`bg-white border-[3px] border-black rounded-xl p-4 mb-4 shadow-[4px_4px_0px_#000] transition-all ${currentStep.completed ? 'opacity-50 grayscale' : 'animate-pulse-glow'
                    }`}>
                    <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 flex-shrink-0 border-[3px] border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_#000] ${currentStep.completed ? 'bg-[#A7F3D0]' : 'bg-[#C7D2FE]'
                            }`}>
                            {currentStep.completed ? (
                                <CheckCircle2 className="w-7 h-7 text-black" strokeWidth={3} />
                            ) : (
                                currentStep.icon
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.5 rounded">
                                    Step {currentStep.id}
                                </span>
                                <span className="font-black uppercase tracking-tight truncate">{currentStep.gesture}</span>
                            </div>
                            <p className="text-sm font-bold text-black/70 leading-tight mb-2">
                                {currentStep.description}
                            </p>
                            <div className="flex items-center gap-2 text-xs font-bold border-t-[2px] border-black/10 pt-2 mt-2">
                                <ArrowRight className="w-4 h-4 text-black" strokeWidth={3} />
                                <span className="uppercase tracking-wide">{currentStep.action}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* List of Steps */}
                <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest text-black/40 mb-3">
                        Checklist
                    </p>
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className={`flex items-center gap-3 p-2 rounded-lg border-[2px] transition-all ${index === currentStepIndex
                                    ? 'bg-white border-black shadow-[2px_2px_0px_#000]'
                                    : 'bg-transparent border-transparent opacity-60'
                                }`}
                        >
                            <div className="w-6 h-6 flex items-center justify-center">
                                {step.completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-black" strokeWidth={3} />
                                ) : (
                                    <div className="w-4 h-4 rounded-full border-[2px] border-black/30" />
                                )}
                            </div>
                            <p className={`text-sm font-bold uppercase ${step.completed ? 'line-through text-black/40' : 'text-black'
                                }`}>
                                {step.gesture}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Completion Message */}
                {progress === 100 && (
                    <div className="mt-6 p-4 bg-[#A7F3D0] border-[3px] border-black rounded-xl shadow-[4px_4px_0px_#000] animate-bounce-in text-center">
                        <h4 className="font-black text-lg uppercase mb-1">Mission Complete! 🚀</h4>
                        <p className="text-sm font-bold">You are now a gesture master.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OBSOnboarding;
