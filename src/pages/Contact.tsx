import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { MainLayout } from "@/components/MainLayout";
import type { ContactFormData, ContactFormErrors } from "@/types/ui";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Send,
  CheckCircle2,
  Smile,
  Sparkles,
  MessageSquare,
  HelpCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { db } from "@/integrations/firebase/client";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";


const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const validate = () => {
    const newErrors: ContactFormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Enter your name";
    if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "Valid email required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;


    try {
      setLoading(true);

      // Save to Firebase (this will trigger the Cloud Function to send emails)
      await addDoc(collection(db, "contacts"), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        phone: formData.phone || "",
        subject: formData.subject || "General Inquiry",
        createdAt: serverTimestamp(),
        status: "new"
      });

      setSubmitted(true);
      toast({
        title: "Message Sent! 🚀",
        description: "We'll be in touch with you shortly.",
      });
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container-wide py-20 pb-40 px-4">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-24 text-center lg:text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-4 lg:justify-start justify-center">
              <div className="bg-[#A7F3D0] border-[3px] border-black px-6 py-2 rounded-full shadow-[4px_4px_0px_#000] rotate-[-2deg]">
                <span className="text-xs font-black uppercase tracking-widest text-black">Get In Touch</span>
              </div>
              <Sparkles className="w-6 h-6 text-black/20" strokeWidth={3} />
            </div>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-black leading-[0.8]">
              Reach <br /> <span className="italic text-[#FFD1B3] text-shadow-neo">Out</span>
            </h1>
            <p className="text-2xl font-bold text-black/40 max-w-xl italic">
              Questions or feedback? We're here to help you master the art of the wave.
            </p>
          </div>

          <div className="neo-card bg-white p-10 flex items-center gap-8 rotate-3">
            <div className="w-20 h-20 bg-[#C7D2FE] border-[3px] border-black rounded-2xl flex items-center justify-center shadow-[6px_6px_0px_#000]">
              <MessageSquare className="w-10 h-10 text-black" strokeWidth={3} />
            </div>
            <div className="text-left">
              <span className="block text-xl font-black uppercase">Support Active</span>
              <span className="text-xs font-black uppercase text-black/40 italic">Average response: 24h</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* SIDEBAR */}
          <div className="lg:col-span-4 space-y-8">
            <div className="neo-card bg-[#C7D2FE] p-10 relative overflow-hidden">
              <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-12 flex items-center gap-4 text-black/40 italic">
                Our Details
              </h2>

              <div className="space-y-12">
                {[
                  {
                    label: "Email",
                    value: "sparsh.mukthi@gmail.com",
                    icon: Mail,
                    href: "mailto:sparsh.mukthi@gmail.com"
                  },
                  {
                    label: "WhatsApp",
                    value: "+91 92632 25604",
                    icon: Phone,
                    href: "https://wa.me/919263225604"
                  },
                  {
                    label: "Location",
                    value: "Bengaluru, India",
                    icon: MapPin
                  }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-white border-[3px] border-black flex items-center justify-center shadow-[4px_4px_0px_#000] rotate-[-5deg] group-hover:rotate-0 transition-transform">
                        <item.icon className="w-6 h-6 text-black" strokeWidth={3} />
                      </div>
                      <div className="space-y-1">
                        <span className="block text-[10px] font-black text-black/30 uppercase tracking-widest">{item.label}</span>
                        {item.href ? (
                          <a href={item.href} className="block text-xl font-black underline decoration-black decoration-2 hover:bg-black hover:text-white transition-all">{item.value}</a>
                        ) : (
                          <span className="block text-xl font-black italic">{item.value}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-12 border-t-[3px] border-black mt-12 flex gap-6">
                {[Github, Linkedin, Instagram].map((Icon, idx) => (
                  <div key={idx} className="w-14 h-14 rounded-full bg-white border-[3px] border-black flex items-center justify-center hover:bg-white shadow-[4px_4px_0px_#000] cursor-pointer transition-all hover:scale-110">
                    <Icon className="w-6 h-6 text-black" />
                  </div>
                ))}
              </div>
            </div>

            <div className="neo-card bg-[#A7F3D0] p-10 rotate-[-1deg] text-center">
              <HelpCircle className="w-12 h-12 text-black mb-6 mx-auto animate-float" />
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Need Quick Help?</h3>
              <p className="font-bold text-black/60 mb-8 italic">Check our library or join the waitlist for updates.</p>
              <div className="grid grid-cols-2 gap-4">
                {['Privacy', 'Terms', 'Shipping', 'Returns'].map(item => (
                  <Link key={item} to={`/${item.toLowerCase()}`} className="neo-btn bg-white py-2 text-xs text-center border-[2px] shadow-[2px_2px_0px_#000]">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="lg:col-span-8">
            <div className="neo-card bg-white p-8 md:p-16 h-full shadow-[16px_16px_0px_#000]">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-10 text-center">
                  <div className="w-32 h-32 rounded-full bg-[#A7F3D0] border-[3px] border-black flex items-center justify-center shadow-[8px_8px_0px_#000]">
                    <CheckCircle2 className="w-16 h-16 text-black" strokeWidth={3} />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-5xl font-black uppercase tracking-tighter">Sent! <br /> <span className="italic text-[#C7D2FE]">THANKS.</span></h3>
                    <p className="text-xl font-bold text-black/40 max-w-sm mx-auto italic">
                      We've received your message and will get back to you as soon as possible.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="neo-btn bg-white px-10">Send Another</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black uppercase tracking-tight">Send a Message</h2>
                    <p className="text-lg font-bold text-black/30 italic">Drop us a line and let's chat.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-black/30">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="FULL NAME"
                          className="neo-input h-16"
                        />
                        {errors.name && <p className="text-xs font-black text-red-500">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-black/30">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="YOU@EXAMPLE.COM"
                          className="neo-input h-16"
                        />
                        {errors.email && <p className="text-xs font-black text-red-500">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/30">Message</label>
                      <textarea
                        rows={6}
                        name="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="HOW CAN WE HELP?"
                        className="neo-input p-6 text-lg italic"
                      />
                      {errors.message && <p className="text-xs font-black text-red-500">{errors.message}</p>}
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-6">
                      <div className="flex items-center gap-4 text-black/20 italic font-black">
                        <Smile className="w-6 h-6" />
                        <span className="text-[10px] uppercase tracking-widest italic">Always Human // Never AI</span>
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="neo-btn bg-[#A7F3D0] text-xl px-12 h-20 w-full md:w-auto"
                      >
                        {loading ? "SENDING..." : "SEND MESSAGE"}
                        <Send className="w-6 h-6 ml-4 inline" strokeWidth={3} />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Contact;
