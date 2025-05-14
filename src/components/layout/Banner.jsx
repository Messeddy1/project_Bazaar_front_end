import { Link } from "react-router-dom";
import MoroccanArtisansAtWork from "/src/assets/images/Moroccan artisans at work.webp";

export default function Banner() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat min-h-[80vh] flex items-center justify-center"
      style={{ backgroundImage: `url(${MoroccanArtisansAtWork})` }}
    >
      {/* Soft overlay with color blend */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-primary/40 to-secondary/40 mix-blend-multiply"></div>
      {/* Decorative floating shapes */}
      <div className="absolute top-8 left-8 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-60 pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-8 right-8 w-56 h-56 bg-secondary/20 rounded-full blur-3xl opacity-60 pointer-events-none animate-float-slower"></div>
      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl px-6 py-20 sm:px-10">
        <div className="backdrop-blur-xl bg-white/20 rounded-3xl p-10 shadow-2xl border border-white/20 flex flex-col items-center gap-6">
          <h1 className="text-4xl sm:text-6xl font-black text-white drop-shadow-2xl leading-tight text-center">
            <span className="block mb-2">Discover the</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient-x">
              Authentic Beauty
            </span>
            <span className="block text-2xl sm:text-4xl font-bold text-white/90 mt-2 tracking-wide">
              of Moroccan Artisanal Products
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-white/90 sm:text-xl text-center font-medium drop-shadow-lg">
            <span className="font-bold text-primary">Bazaar</span> brings you a
            curated collection of handmade Moroccan treasures. Each piece is a
            story of tradition, culture, and craftsmanship—woven, carved, and
            painted by skilled artisans to bring warmth and soul to your home.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              to={"/store"}
              className="inline-block rounded-full bg-gradient-to-r from-primary to-secondary px-12 py-4 text-lg font-extrabold text-white shadow-lg hover:scale-105 hover:from-secondary hover:to-primary hover:shadow-2xl transition-all duration-300"
            >
              Shop Now
            </Link>
            <Link
              to={"/aboutus"}
              className="inline-block rounded-full border-2 border-white/70 px-12 py-4 text-lg font-bold text-white/90 hover:bg-white/10 hover:text-primary transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
      {/* Custom keyframes for floating shapes */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px);}
            50% { transform: translateY(-20px);}
          }
          @keyframes float-slower {
            0%, 100% { transform: translateY(0px);}
            50% { transform: translateY(30px);}
          }
          .animate-float-slow { animation: float-slow 7s ease-in-out infinite; }
          .animate-float-slower { animation: float-slower 10s ease-in-out infinite; }
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 5s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}
