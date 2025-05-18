

export default function Section() {
  return (
    
  <div className="py-16 bg-white/70 backdrop-blur-md rounded-lg">
  <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-4">
    
    <div className="flex flex-col items-center text-center">
      <div className="bg-secondary text-primary p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
        <i className="fa-solid fa-truck-fast text-4xl"></i>
      </div>
      <p className="mt-4 text-slate-800 text-base font-medium">
        Fast & Free Shipping
      </p>
    </div>

    <div className="flex flex-col items-center text-center">
      <div className="bg-secondary text-primary p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
        <i className="fa-solid fa-shield text-4xl"></i>
      </div>
      <p className="mt-4 text-slate-800 text-base font-medium">
        Secure Transactions
      </p>
    </div>

    <div className="flex flex-col items-center text-center">
      <div className="bg-secondary text-primary p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
        <i className="fa-solid fa-wallet text-4xl"></i>
      </div>
      <p className="mt-4 text-slate-800 text-base font-medium">
        Easy Payment Options
      </p>
    </div>

    <div className="flex flex-col items-center text-center">
      <div className="bg-secondary text-primary p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
        <i className="fa-solid fa-award text-4xl"></i>
      </div>
      <p className="mt-4 text-slate-800 text-base font-medium">
        Quality Guarantee
      </p>
    </div>

  </div>
</div>

  );
}
