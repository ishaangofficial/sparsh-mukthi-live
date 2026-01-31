import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { MainLayout } from "@/components/MainLayout";
import {
  Check,
  ArrowRight,
  Sparkles,
  Zap,
  Smile,
  ShieldCheck,
  Star,
  Heart
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const Pricing = () => {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("yearly");
  const [showPayment, setShowPayment] = useState(false);
  const [processing, setProcessing] = useState(false);

  const plans = [
    {
      name: "Starter Plan",
      price: "$9",
      period: "month",
      value: "monthly",
      savings: null,
      icon: <Zap className="w-10 h-10 text-black" />,
      tagline: "Perfect for getting started",
      color: "bg-[#C7D2FE]",
      features: [
        "Full hand tracking",
        "High-frequency sync",
        "Works with OBS & Zoom",
        "Custom gesture mapping",
        "Standard support"
      ]
    },
    {
      name: "Pro Experience",
      price: "$89",
      period: "year",
      value: "yearly",
      savings: "Save 20%",
      icon: <Sparkles className="w-10 h-10 text-black" />,
      tagline: "The complete professional setup",
      color: "bg-[#A7F3D0]",
      features: [
        "Everything in Starter",
        "Full gesture library",
        "Priority wizard support",
        "Beta access to features",
        "Unlimited custom actions",
        "Multi-device license"
      ]
    }
  ];

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessing(false);
    toast({
      title: "Success! 🚀",
      description: "Your professional license is now active.",
    });
    setShowPayment(false);
  };

  return (
    <MainLayout>
      <div className="container-wide py-20 pb-40 px-4">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-24 gap-12 text-center lg:text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-4 lg:justify-start justify-center">
              <div className="bg-[#FFD1B3] border-[3px] border-black px-6 py-2 rounded-full shadow-[4px_4px_0px_#000] rotate-[-2deg]">
                <span className="text-xs font-black uppercase tracking-widest text-black">Pricing Plans</span>
              </div>
              <Star className="w-6 h-6 text-black/20" strokeWidth={3} />
            </div>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-black leading-[0.8]">
              Upgrade <br /> <span className="italic text-[#A7F3D0] text-shadow-neo">Standard</span>
            </h1>
            <p className="text-2xl font-bold text-black/40 max-w-xl italic">
              Choose the tier that fits your workflow and start commanding your world.
            </p>
          </div>

          <div className="neo-card bg-white p-10 flex items-center gap-8 rotate-2">
            <div className="w-20 h-20 bg-[#C7D2FE] border-[3px] border-black rounded-2xl flex items-center justify-center shadow-[6px_6px_0px_#000]">
              <ShieldCheck className="w-10 h-10 text-black" strokeWidth={3} />
            </div>
            <div className="text-left">
              <span className="block text-xl font-black uppercase">Secure Checkout</span>
              <span className="text-xs font-black uppercase text-black/40 italic">Industry standard encryption</span>
            </div>
          </div>
        </div>

        {!showPayment ? (
          <>
            {/* PLAN TOGGLE */}
            <div className="flex justify-center mb-24">
              <div className="bg-white border-[3px] border-black p-2 rounded-2xl shadow-[8px_8px_0px_#000] flex gap-2">
                <button
                  onClick={() => setSelectedPlan("monthly")}
                  className={`px-10 py-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all ${selectedPlan === "monthly"
                    ? "bg-[#C7D2FE] border-[3px] border-black shadow-[4px_4px_0px_#000]"
                    : "hover:bg-muted"
                    }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setSelectedPlan("yearly")}
                  className={`px-10 py-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all relative ${selectedPlan === "yearly"
                    ? "bg-[#A7F3D0] border-[3px] border-black shadow-[4px_4px_0px_#000]"
                    : "hover:bg-muted"
                    }`}
                >
                  Yearly
                  {selectedPlan === "yearly" && (
                    <motion.span
                      layoutId="savings"
                      className="absolute -top-6 -right-6 text-[10px] bg-white border-[2px] border-black text-black px-3 py-1 rounded-full font-black uppercase rotate-12"
                    >
                      Best Value!
                    </motion.span>
                  )}
                </button>
              </div>
            </div>

            {/* PRICING CARDS */}
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <div
                  key={plan.value}
                  className={`neo-card p-12 transition-all duration-500 group ${plan.color} ${plan.value === selectedPlan ? 'rotate-1 scale-[1.02]' : 'hover:scale-[1.01]'}`}
                >
                  <div className="flex items-start justify-between mb-12">
                    <div className="bg-white border-[3px] border-black p-6 rounded-2xl shadow-[6px_6px_0px_#000] rotate-[-5deg] group-hover:rotate-0 transition-transform">
                      {plan.icon}
                    </div>
                    {plan.savings && (
                      <Badge className="bg-white text-black border-[3px] border-black shadow-[3px_3px_0px_#000] font-black text-xs uppercase px-4 py-2">
                        {plan.savings}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2 mb-10">
                    <h3 className="text-5xl font-black text-black uppercase tracking-tighter">{plan.name}</h3>
                    <p className="text-black/40 font-black text-xs uppercase tracking-widest italic">{plan.tagline}</p>
                  </div>

                  <div className="mb-12 flex items-baseline gap-3">
                    <span className="text-8xl font-black text-black tracking-tighter text-shadow-neo">{plan.price}</span>
                    <span className="text-black/40 text-2xl font-black italic">/{plan.period}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedPlan(plan.value as "monthly" | "yearly");
                      setShowPayment(true);
                    }}
                    className={`w-full mb-12 h-20 text-xl font-black uppercase tracking-widest neo-btn bg-white`}
                  >
                    Select Plan
                    <ArrowRight className="ml-3 w-8 h-8 inline" strokeWidth={3} />
                  </button>

                  <div className="space-y-6">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="bg-white border-[2px] border-black p-1 rounded-full">
                          <Check className="w-4 h-4 text-black" strokeWidth={4} />
                        </div>
                        <span className="text-black font-black italic text-lg">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* PAYMENT CARD */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto neo-card bg-white p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-black opacity-10" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
              <div className="flex items-center gap-8">
                <div className="w-24 h-24 bg-[#A7F3D0] border-[3px] border-black rounded-[2rem] flex items-center justify-center shadow-[6px_6px_0px_#000] rotate-[-5deg]">
                  <Smile className="w-12 h-12 text-black animate-bounce" />
                </div>
                <div>
                  <h2 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter leading-none text-shadow-neo">Purchase<br /> Plan</h2>
                  <p className="text-xs font-black text-black/30 uppercase tracking-widest mt-4">
                    Tier: <span className="text-black italic font-black">{selectedPlan.toUpperCase()}</span>
                  </p>
                </div>
              </div>
              <div className="text-center md:text-right">
                <span className="text-7xl font-black text-black text-shadow-neo">{selectedPlan === "monthly" ? "$9" : "$89"}</span>
                <span className="block text-xs font-black text-black/20 uppercase tracking-widest mt-2 italic">Billed Today</span>
              </div>
            </div>

            <div className="neo-card bg-[#fdfcf0] p-10 mb-12 space-y-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/30 text-shadow-neo">Full Name</label>
                <input type="text" placeholder="YOUR NAME" className="neo-input h-16 uppercase italic" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/30">Card Details</label>
                <input type="text" placeholder="0000 0000 0000 0000" className="neo-input h-16 font-mono" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <button
                onClick={() => setShowPayment(false)}
                className="neo-btn bg-white hover:bg-muted text-black/40 hover:text-black flex-1"
                disabled={processing}
              >
                Go Back
              </button>
              <button
                onClick={handlePayment}
                className="neo-btn bg-[#A7F3D0] flex-[2] text-2xl"
                disabled={processing}
              >
                {processing ? "PROCESSING..." : "CONFIRM PURCHASE"}
              </button>
            </div>
          </motion.div>
        )}

        {/* FUN FAQ */}
        <div className="mt-48">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black text-black uppercase tracking-tighter italic text-shadow-neo text-[#FFD1B3]">Common Questions</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {[
              {
                q: "Can I cancel my subscription?",
                a: "Of course! No long-term commitments. You can cancel at any time through your settings.",
                color: "bg-[#C7D2FE]"
              },
              {
                q: "Is there a free trial?",
                a: "You can try out the basic interface in our browser demo for free anytime!",
                color: "bg-[#A7F3D0]"
              },
              {
                q: "What payment methods do you take?",
                a: "We accept all major credit cards and secure online payment platforms.",
                color: "bg-[#FFD1B3]"
              },
              {
                q: "Do updates cost extra?",
                a: "No! All active members get the latest features and optimizations automatically.",
                color: "bg-[#FDE68A]"
              }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: -4, y: -4 }}
                className={`neo-card p-12 ${faq.color} transition-all`}
              >
                <h3 className="text-2xl font-black mb-6 uppercase tracking-tight italic underline decoration-black decoration-4">{faq.q}</h3>
                <p className="text-xl font-bold text-black/60 leading-snug">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-40 flex justify-center opacity-20">
          <Heart className="w-12 h-12 text-[#FCA5A5] fill-current animate-pulse" />
        </div>
      </div>
    </MainLayout>
  );
};

export default Pricing;
