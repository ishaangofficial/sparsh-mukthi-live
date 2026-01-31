import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MainLayout } from "@/components/MainLayout";
import { Home, AlertTriangle, Ghost } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Not Found", location.pathname);
  }, [location.pathname]);

  return (
    <MainLayout>
      <div className="min-h-[80vh] flex items-center justify-center p-6 text-center">
        <div className="neo-card bg-[#FFD1B3] p-16 max-w-2xl w-full relative group">
          <div className="mb-12 flex justify-center">
            <div className="p-8 bg-white border-[3px] border-black rounded-full shadow-[6px_6px_0px_#000] rotate-12 group-hover:rotate-0 transition-transform">
              <Ghost className="w-24 h-24 text-black animate-float" strokeWidth={3} />
            </div>
          </div>

          <h1 className="mb-4 text-8xl md:text-[150px] font-black text-black tracking-tighter leading-none text-shadow-neo">404</h1>
          <h2 className="mb-8 text-3xl md:text-5xl font-black uppercase italic">Oops! Ghost Town.</h2>
          <p className="mb-12 text-xl font-bold text-black/40 max-w-lg mx-auto leading-tight italic">
            This page disappeared like magic. We couldn't find anything at <span className="text-black bg-white px-2 border-[2px] border-black">{location.pathname}</span>.
          </p>

          <Link to="/">
            <button className="neo-btn bg-white text-xl px-12 h-20">
              <Home className="w-8 h-8 mr-3 inline" strokeWidth={3} />
              Back to Safety
            </button>
          </Link>

          <div className="mt-16 pt-8 border-t-[3px] border-black text-[10px] font-black uppercase tracking-widest opacity-20 italic">
            Error_Found: Space_Time_Rupture
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFound;
