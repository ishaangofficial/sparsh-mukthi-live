import { Link } from "react-router-dom";
import {
  Hand,
  Github,
  Linkedin,
  ArrowUpRight,
  Heart
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-40 border-t-[3px] border-black bg-white overflow-hidden">
      {/* Background Fun */}
      <div className="absolute inset-0 bg-dot-pattern opacity-5 pointer-events-none" />

      <div className="container-wide relative z-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">

          {/* Brand/Vision Section */}
          <div className="lg:col-span-5 space-y-10 text-center lg:text-left">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="w-16 h-16 bg-[#A7F3D0] rounded-2xl border-[3px] border-black flex items-center justify-center shadow-[4px_4px_0px_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:shadow-none transition-all">
                <Hand className="w-8 h-8 text-black" />
              </div>
              <span className="text-4xl font-black uppercase tracking-tighter text-black">Sparsh <span className="italic underline decoration-[#FFD1B3]">Mukthi</span></span>
            </Link>

            <p className="text-xl text-black/60 font-bold leading-relaxed max-w-md">
              The weirdly wonderful way to control your computer without ever touching it. Making tech talk to humans again.
            </p>

            <div className="flex justify-center lg:justify-start gap-4">
              <a href="https://github.com/keshav-kr-agrawal/SM_web" target="_blank" className="neo-btn bg-white px-6 py-2 flex items-center gap-2">
                <Github className="w-5 h-5" />
                <span className="text-xs">Repo</span>
              </a>
              <a href="https://www.linkedin.com/company/intellikat/" target="_blank" className="neo-btn bg-[#C7D2FE] px-6 py-2 flex items-center gap-2">
                <Linkedin className="w-5 h-5" />
                <span className="text-xs">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD1B3] text-shadow-neo">Interface</h3>
              <ul className="space-y-4">
                {['Home', 'Studio', 'Training', 'Library', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-black/60 hover:text-black font-black flex items-center justify-center md:justify-start gap-2 group transition-all">
                      <span className="text-md uppercase">{item}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#A7F3D0] text-shadow-neo">Legal Stuff</h3>
              <ul className="space-y-4">
                {['Terms', 'Privacy', 'Shipping', 'Cancellation'].map((item) => (
                  <li key={item}>
                    <Link to={`/${item.toLowerCase()}`} className="text-black/60 hover:text-black font-black uppercase text-md">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#C7D2FE] text-shadow-neo">Socials</h3>
              <ul className="space-y-4">
                <li className="space-y-1">
                  <span className="block text-[10px] font-black uppercase text-black/20 tracking-widest">Say Hi!</span>
                  <a href="mailto:sparsh.mukthi@gmail.com" className="text-black hover:text-primary font-black text-md transition-colors underline decoration-black decoration-2">
                    sparsh.mukthi@gmail.com
                  </a>
                </li>
                <li className="space-y-1">
                  <span className="block text-[10px] font-black uppercase text-black/20 tracking-widest">Where?</span>
                  <span className="block text-black font-black text-md">Bengaluru, India 🇮🇳</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t-[3px] border-black flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-6">
            <p className="text-xs font-black text-black/40 uppercase tracking-widest">
              © {new Date().getFullYear()} Sparsh Mukthi // Designed and developed by <a href="https://hikat.xyz" target="_blank" className="underline decoration-black decoration-2 hover:bg-accent hover:text-white transition-all">Hikat</a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Heart className="w-8 h-8 text-[#FCA5A5] fill-current" strokeWidth={3} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
