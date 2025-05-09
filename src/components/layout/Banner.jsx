import { Link } from "react-router-dom";
import MoroccanArtisansAtWork from "/src/assets/images/Moroccan artisans at work.webp"; // تأكد من اسم الملف الصحيح

export default function Banner() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${MoroccanArtisansAtWork})` }}
    >
    <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative mx-auto max-w-screen-xl px-4 py-32 sm:px-6 lg:flex lg:h-screen lg:items-center lg:px-8">
        <div className="max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
          <h1 className="text-3xl font-extrabold text-light sm:text-5xl">
            Discover the Authentic Beauty of
            <strong className="block font-extrabold text-primary"> Moroccan Artisanal Products </strong>
          </h1>

          <p className="mt-4 max-w-lg text-light sm:text-xl/relaxed">
            <strong>Bazaar</strong> offers a curated collection of handmade Moroccan artisan products. From woven textiles to pottery and wooden treasures, each piece reflects Moroccan tradition, culture, and craftsmanship, bringing a unique touch to your home.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-center">
            <Link
              to={"/store"}
              className="block w-full rounded-sm  bg-primary px-12 py-3 text-sm font-medium text-light shadow-sm  hover:bg-secondary sm:w-auto"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
