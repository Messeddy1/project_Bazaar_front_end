

export default function Section() {
  return (
    <div className=" py-10">
      <div className="container mx-auto flex flex-wrap justify-center items-start gap-16 md:gap-24">
        <div className="flex flex-col items-center">
          <div className="text-3xl text-primary px-6 py-3 rounded-sm bg-secondary ">
            {
              // <Truck className="h-6 w-6 text-amber-300" />
            }
            <i className="fa-solid fa-truck-fast"></i>
          </div>
          <p className="text-slate-700 text-sm font-medium text-center max-w-[100px]">
            Fast & Free Shipping
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-3xl text-primary px-6 py-3 rounded-sm bg-secondary ">
            {
              // <Shield className="h-6 w-6 text-amber-300" />
            }{" "}
            <i className="fa-solid fa-shield"></i>
          </div>
          <p className="text-slate-700 text-sm font-medium text-center max-w-[100px]">
            Secure Transactions
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-3xl text-primary px-6 py-3 rounded-sm bg-secondary ">
            {
              // <Wallet className="h-6 w-6 text-amber-300" />
            }{" "}
            <i className="fa-solid fa-wallet"></i>
          </div>
          <p className="text-slate-700 text-sm font-medium text-center max-w-[100px]">
            Easy Payment Options
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-3xl text-primary px-6 py-3 rounded-sm bg-secondary ">
            {
              // <Award className="h-6 w-6 text-amber-300" />
            }
            <i className="fa-solid fa-award"></i>
          </div>
          <p className="text-slate-700 text-sm font-medium text-center max-w-[100px]">
            Quality Guarantee
          </p>
        </div>
      </div>
    </div>
  );
}
