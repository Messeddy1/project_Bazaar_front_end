/* eslint-disable react/prop-types */

export default function SaveTage({discount}) {
  return (
    <div className="absolute -right-12 top-8 rotate-45 transform">
      <div className="bg-gradient-to-r from-primary to-secondary px-12 py-1.5 text-white text-sm font-bold shadow-lg 
        backdrop-blur-sm rounded-sm border border-white/10 w-40 text-center animate-pulse">
        Save {discount}%
      </div>
      <div className="absolute inset-0 bg-white/20 blur-sm -z-10"></div>
    </div>
  )
}
