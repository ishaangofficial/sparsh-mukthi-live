import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MainLayout } from "@/components/MainLayout";
import {
  Hand,
  Pointer,
  LayoutGrid,
  CircleDot,
  Zap,
  Lightbulb,
  Crosshair,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Book
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const gestures = {
  basic: [
    {
      name: "The High-Five",
      icon: <Hand className="w-10 h-10 md:w-12 md:h-12" />,
      description: "Spread your fingers wide like you're greeting a friend.",
      action: "System Recording Toggle",
      difficulty: "Easy",
      priority: "Must Know",
      color: "bg-[#A7F3D0]"
    },
    {
      name: "Pointy Finger",
      icon: <Pointer className="w-10 h-10 md:w-12 md:h-12" />,
      description: "Just point at the screen with your index finger.",
      action: "Audio Mute Toggle",
      difficulty: "Easy",
      priority: "Must Know",
      color: "bg-[#C7D2FE]"
    },
    {
      name: "Box Frame",
      icon: <LayoutGrid className="w-10 h-10 md:w-12 md:h-12" />,
      description: "Use your thumb and index to make an L-shape.",
      action: "Next Scene",
      difficulty: "Medium",
      priority: "Fun stuff",
      color: "bg-[#FFD1B3]"
    }
  ],
  advanced: [
    {
      name: "Nexus Loop",
      icon: <CircleDot className="w-10 h-10 md:w-12 md:h-12" />,
      description: "Make a circle with your thumb and finger. Pure magic.",
      action: "Start Stream",
      difficulty: "Hard",
      priority: "Pro Only",
      color: "bg-[#FDE68A]"
    },
  ]
};

const GestureLibrary = () => {
  return (
    <MainLayout>
      <div className="container-wide py-12 md:py-20 pb-32 px-4 md:px-12">

        {/* FUN HEADER */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 md:mb-24 gap-10 text-center lg:text-left">
          <div className="space-y-6 w-full lg:w-auto">
            <div className="flex items-center gap-4 lg:justify-start justify-center">
              <div className="bg-[#A7F3D0] border-[3px] border-black px-4 md:px-6 py-1.5 md:py-2 rounded-full shadow-[4px_4px_0px_#000] rotate-[-2deg]">
                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black">Spellbook v2.0</span>
              </div>
              <Book className="w-5 h-5 md:w-6 md:h-6 text-black/20" strokeWidth={3} />
            </div>
            <h1 className="text-5xl md:text-9xl font-black uppercase tracking-tighter text-black leading-[0.85]">
              Magic <br /> <span className="italic text-[#C7D2FE] text-shadow-neo">Moves</span>
            </h1>
            <p className="text-lg md:text-2xl font-bold text-black/40 max-w-xl italic mx-auto lg:mx-0">
              The legendary library of touchless spells. Learn the moves that make the magic happen.
            </p>
          </div>

          <div className="neo-card bg-white p-6 md:p-10 flex flex-col items-center gap-4 md:gap-6 rotate-2 shadow-[10px_10px_0px_#000] shrink-0">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFD1B3] border-[3px] border-black rounded-xl md:rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_#000]">
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-black animate-float" />
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-black italic">12+</span>
              <span className="text-[10px] md:text-xs font-black uppercase text-black/40">Spells Mapped</span>
            </div>
          </div>
        </div>

        <Tabs defaultValue="basic" className="w-full">
          <div className="flex justify-center mb-16 md:mb-24">
            <TabsList className="bg-white border-[3px] border-black p-1 md:p-2 rounded-xl md:rounded-2xl h-auto shadow-[6px_6px_0px_#000] md:shadow-[8px_8px_0px_#000] flex-wrap justify-center">
              <TabsTrigger value="basic" className="rounded-lg md:rounded-xl px-6 md:px-12 py-3 md:py-5 text-[10px] md:text-sm font-black uppercase tracking-widest data-[state=active]:bg-[#A7F3D0] data-[state=active]:shadow-[4px_4px_0px_#000] border-[3px] border-transparent data-[state=active]:border-black transition-all">Basic</TabsTrigger>
              <TabsTrigger value="advanced" className="rounded-lg md:rounded-xl px-6 md:px-12 py-3 md:py-5 text-[10px] md:text-sm font-black uppercase tracking-widest data-[state=active]:bg-[#C7D2FE] data-[state=active]:shadow-[4px_4px_0px_#000] border-[3px] border-transparent data-[state=active]:border-black transition-all">Advanced</TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <TabsContent value="basic" className="space-y-8 md:space-y-10 focus:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              >
                {gestures.basic.map((gesture, i) => (
                  <div key={i} className={`neo-card p-8 md:p-12 group relative ${gesture.color} hover:rotate-1 shadow-[8px_8px_0px_#000]`}>
                    <div className="flex items-start justify-between mb-8 md:mb-12">
                      <div className="bg-white border-[3px] border-black p-4 md:p-6 rounded-xl md:rounded-2xl shadow-[4px_4px_0px_#000] md:shadow-[6px_6px_0px_#000] rotate-[-5deg] group-hover:rotate-0 transition-transform shrink-0">
                        {gesture.icon}
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <Badge className="bg-white text-black border-[2px] md:border-[3px] border-black shadow-[2px_2px_0px_#000] md:shadow-[3px_3px_0px_#000] font-black text-[8px] md:text-[10px] uppercase px-3 md:px-4 py-1.5 md:py-2">
                          {gesture.difficulty}
                        </Badge>
                        <Badge className="bg-black text-white border-[2px] md:border-[3px] border-black font-black text-[8px] md:text-[10px] uppercase px-3 md:px-4 py-1.5 md:py-2 opacity-20">
                          {gesture.priority}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="text-2xl md:text-4xl font-black mb-3 md:mb-4 text-black uppercase tracking-tighter italic leading-tight">{gesture.name}</h3>
                    <p className="text-lg md:text-xl font-bold text-black/60 leading-tight mb-8 md:mb-12 italic">{gesture.description}</p>

                    <div className="pt-8 md:pt-10 border-t-[2px] md:border-t-[3px] border-black flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="block text-[8px] md:text-[10px] font-black uppercase tracking-widest text-black/40">Action</span>
                        <span className="block text-lg md:text-xl font-black italic leading-tight">{gesture.action}</span>
                      </div>
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-[3px] border-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 shrink-0">
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-black" strokeWidth={3} />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-8 md:space-y-10 focus:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              >
                {gestures.advanced.map((gesture, i) => (
                  <div key={i} className={`neo-card p-8 md:p-12 group relative ${gesture.color} hover:scale-[1.02] shadow-[8px_8px_0px_#000]`}>
                    <div className="flex items-start justify-between mb-8 md:mb-12">
                      <div className="bg-white border-[3px] border-black p-4 md:p-6 rounded-xl md:rounded-2xl shadow-[4px_4px_0px_#000] md:shadow-[6px_6px_0px_#000] rotate-5 group-hover:rotate-0 transition-transform shrink-0">
                        {gesture.icon}
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <Badge className="bg-white text-black border-[2px] md:border-[3px] border-black shadow-[2px_2px_0px_#000] md:shadow-[3px_3px_0px_#000] font-black text-[8px] md:text-[10px] uppercase px-3 md:px-4 py-1.5 md:py-2">
                          {gesture.difficulty}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="text-2xl md:text-4xl font-black mb-3 md:mb-4 text-black uppercase tracking-tighter italic leading-tight">{gesture.name}</h3>
                    <p className="text-lg md:text-xl font-bold text-black/60 leading-tight mb-8 md:mb-12 italic">{gesture.description}</p>

                    <div className="pt-8 md:pt-10 border-t-[2px] md:border-t-[3px] border-black flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="block text-[8px] md:text-[10px] font-black uppercase tracking-widest text-black/40">Advanced Protocol</span>
                        <span className="block text-lg md:text-xl font-black italic leading-tight">{gesture.action}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>

        {/* FUN OPTIMIZATION TIPS */}
        <div className="mt-24 md:mt-48">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-12 md:mb-20 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter leading-none">
              Make the <br className="hidden md:block" /> <span className="underline decoration-[#FFD1B3] decoration-[10px] underline-offset-4">Magic Better</span>
            </h2>
            <div className="h-[3px] flex-1 bg-black hidden md:block" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Crosshair, title: "Stay Central", detail: "Keep your hand in the middle of the camera's eye.", color: "bg-[#A7F3D0]" },
              { icon: Lightbulb, title: "Bring Light", detail: "The magic needs light to see your awesome moves.", color: "bg-[#FDE68A]" },
              { icon: TrendingUp, title: "Be Smooth", detail: "Dance through your gestures with a steady hand.", color: "bg-[#C7D2FE]" },
              { icon: Zap, title: "Stay Fast", detail: "Minimize the noise for instant magical results.", color: "bg-[#FFD1B3]" }
            ].map((tip, i) => (
              <div key={i} className={`neo-card p-8 md:p-10 ${tip.color} hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_#000]`}>
                <div className="mb-6 md:mb-8 bg-white border-[3px] border-black p-4 rounded-xl md:rounded-2xl w-fit shadow-[4px_4px_0px_#000]">
                  <tip.icon className="w-6 h-6 md:w-8 md:h-8 text-black" strokeWidth={3} />
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-2 md:mb-3 uppercase tracking-tight italic">{tip.title}</h3>
                <p className="text-base md:text-lg font-bold text-black/60 leading-snug">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default GestureLibrary;
