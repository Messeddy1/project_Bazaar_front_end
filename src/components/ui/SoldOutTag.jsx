const SoldOutTag = () => {
  return (
    <div className="absolute -left-12 top-8 -rotate-45 transform">
      <div className="bg-gradient-to-r from-red-500 to-red-600 px-12 py-1.5 text-white font-bold shadow-lg 
        backdrop-blur-sm rounded-sm border border-white/10 w-40 text-center text-sm tracking-wider
        animate-pulse">
        Sold Out
      </div>
      <div className="absolute inset-0 bg-white/20 blur-sm -z-10"></div>
    </div>
  );
};

export default SoldOutTag;
