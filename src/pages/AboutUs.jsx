import { lazy, useEffect } from "react";
import MoroccanPottery from "../assets/images/Moroccan pottery being handcrafted.webp";

import Banner from "../components/layout/Banner";

export default function AboutUs() {
  useEffect(() => {
    document.title = "About us - BAZAAR";
  }, []);
  const OueValueCard = [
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
    <div className="bg-primary">
      {/* Hero Section */}
      <Banner />

      {/* Mission Section */}
      <section className="py-16 md:py-24 container mx-auto bg-light  px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 w-full  ">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
            Our Mission
          </h2>
          <p className="text-lg text-secondary leading-relaxed">
            At Bazaar, we are passionate about preserving and sharing the rich
            heritage of Moroccan craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center bg-light p-6 ">
          <img
            src={MoroccanPottery}
            alt="Moroccan pottery being handcrafted"
            width={800}
            height={800}
            className="rounded-lg"
            onLoad={lazy}
          />
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary">
              Our Story
            </h3>
            <p className="text-secondary leading-relaxed">
            Founded in 2018, Treasures of Morocco began with a simple mission: to share the rich cultural heritage of Morocco with the world. Our journey started when our founder, Amina, returned to her homeland and was captivated once again by the incredible craftsmanship that has been passed down through generations.

            What began as a small collection of handpicked items from local artisans has grown into a curated marketplace that supports over 200 craftspeople across Morocco. We work directly with artisans to ensure fair compensation and to preserve traditional techniques that might otherwise be lost to time.
            
            Each product in our collection tells a story - of ancient traditions, meticulous craftsmanship, and the hands that created it. When you purchase from Treasures of Morocco, you&apos;re not just buying an item; you&apos;re becoming part of a centuries-old legacy.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-light">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {OueValueCard.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  {item.title}
                </h3>
                <p className="text-secondary">
                  {" "}
                  {item.description.toLowerCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
    </div>
  );
}
