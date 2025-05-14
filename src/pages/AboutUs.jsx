import { useEffect } from "react";
import MoroccanPottery from "../assets/images/Moroccan pottery being handcrafted.webp";
import Banner from "../components/layout/Banner";

export default function AboutUs() {
  useEffect(() => {
    document.title = "About us - BAZAAR";
  }, []);
  const OurValueCard = [
    {
      title: "Authenticity",
      description:
        "We personally source each item in our collection, working directly with artisans to ensure every piece is authentic and of the highest quality. We value traditional techniques and materials that have been used for centuries.",
    },
    {
      title: "Sustainability",
      description:
        "We're committed to ethical practices that respect both people and planet. Our artisans use sustainable materials and methods, and we ensure fair compensation for their exceptional work.",
    },
    {
      title: "Cultural Appreciation",
      description:
        "We believe in honoring the cultural significance behind each piece. We share the stories and traditions that inspire our collection, fostering a deeper appreciation for Moroccan heritage.",
    },
  ];
  return (
    <div className="bg-gradient-to-b from-primary via-light to-primary min-h-screen">
      {/* Hero Section */}
      <Banner />

      {/* Mission Section */}
      <section className="py-20 md:py-28 container mx-auto bg-light/80 rounded-2xl shadow-xl px-4 mt-8">
        <div className="max-w-3xl mx-auto text-center mb-16 w-full">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-primary drop-shadow-lg">
            Our Mission
          </h2>
          <p className="text-xl text-secondary leading-relaxed">
            At Bazaar, we are passionate about preserving and sharing the rich
            heritage of Moroccan craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center bg-light/60 p-8 rounded-xl shadow-lg">
          <img
            src={MoroccanPottery}
            alt="Moroccan pottery being handcrafted"
            width={800}
            height={800}
            className="rounded-2xl shadow-2xl border-4 border-primary/30"
          />
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold text-primary">
              Our Story
            </h3>
            <p className="text-secondary leading-relaxed text-lg">
              Founded in 2018, Treasures of Morocco began with a simple mission: to share the rich cultural heritage of Morocco with the world. Our journey started when our founder, Amina, returned to her homeland and was captivated once again by the incredible craftsmanship that has been passed down through generations.
              <br /><br />
              What began as a small collection of handpicked items from local artisans has grown into a curated marketplace that supports over 200 craftspeople across Morocco. We work directly with artisans to ensure fair compensation and to preserve traditional techniques that might otherwise be lost to time.
              <br /><br />
              Each product in our collection tells a story - of ancient traditions, meticulous craftsmanship, and the hands that created it. When you purchase from Treasures of Morocco, you&apos;re not just buying an item; you&apos;re becoming part of a centuries-old legacy.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-secondary/10 to-primary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-14 text-center text-light drop-shadow-lg">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {OurValueCard.map((item, index) => (
              <div
                key={index}
                className="bg-white/90 p-10 rounded-2xl shadow-xl border-t-4 border-primary hover:scale-105 hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  {item.title}
                </h3>
                <p className="text-secondary text-lg">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
