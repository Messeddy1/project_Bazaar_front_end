import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <section className="py-16 md:py-24 container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
        Connect With Us
      </h2>
      <p className="text-lg text-primary mb-8">
        Have questions? We had love to hear from you.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
        <p className="text-primary">📍 123 Artisan Way, Marrakech, Morocco</p>
        <p className="text-primary">✉ hello@bazaar-morocco.com</p>
        <p className="text-primary">📞 +212 555 123 456</p>
      </div>
      <Link
        to="/contactus"
        className="bg-primary  text-light px-6 py-3 rounded-lg"
      >
        Contact Us
      </Link>
      <footer className="text-center mt-5">
        <p className="text-primary">© {new Date().getFullYear()} All Rights Reserved</p>
      </footer>
    </section>
  );
}
