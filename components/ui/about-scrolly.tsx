"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Swap the image paths for your own files in /public
const values = [
  {
    title: "Stay updated",
    image: "/desktop-image.jpg",
    alt: "A desktop computer setup",
    body: "We provide the latest tech products and accessories to keep you up to date with the latest technology trends. Our store offers a wide range of products, from laptops and desktops to smart watches and phones, all at competitive prices. In addition to our products, we also provide helpful resources and guides to help you make informed decisions about your tech purchases. Our team of experts is always available to answer any questions you may have and provide personalized recommendations based on your needs and preferences. Whether you're a tech enthusiast or just looking for the latest gadgets, our store has something for everyone.",
  },
  {
    title: "Customised to your needs",
    image: "/laptop-image.jpg",
    alt: "A laptop on a desk",
    body: "Our laptops and PCs are fully customizable to meet your specific needs and preferences. We understand that every user has unique requirements when it comes to their computing experience, which is why we offer a range of customization options for our products. From selecting the processor and graphics card to choosing the amount of RAM and storage, our customers have the flexibility to create a device that is tailored to their individual needs. Our team of experts is available to provide guidance and support throughout the customization process, ensuring that our customers receive a product that meets their expectations and exceeds their performance requirements.",
  },
  {
    title: "Longevity",
    image: "/laptop-image-2.jpg",
    alt: "A durable laptop",
    body: "We understand that our customers want products that are built to last, which is why we prioritize longevity in our laptops and PCs. Our devices are designed with high-quality components and materials that are built to withstand the rigors of daily use. We also conduct rigorous testing and quality control measures to ensure that our products meet the highest standards of durability and reliability. In addition, we offer warranties and support services to provide our customers with peace of mind and ensure that their devices continue to perform at their best for years to come. If we are not able to provide a product that meets our customers' expectations for longevity, we will work with them to find a suitable solution or alternative.",
  },
];

export default function AboutScrolly() {
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // The observed area is a thin band across the middle of the viewport.
    // Whichever text block crosses that band becomes the active one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number(entry.target.getAttribute("data-index")));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    blocks.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section w-screen scroll-mt-24 bg-gradient-to-br from-secondary-color to-primary-color py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-2">
        {/* Desktop: images stay pinned and crossfade */}
        <div className="hidden md:block">
          <div className="sticky top-24 h-[70vh] overflow-hidden rounded-2xl shadow-lg">
            {values.map((v, i) => (
              <Image
                key={v.title}
                src={v.image}
                alt={v.alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                aria-hidden={active !== i}
                className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Text scrolls freely */}
        <div>
          {values.map((v, i) => (
            <article
              key={v.title}
              data-index={i}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className="flex min-h-[70vh] flex-col justify-center gap-5 py-8 md:min-h-screen"
            >
              {/* Mobile: image sits above its own text */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg md:hidden">
                <Image src={v.image} alt={v.alt} fill sizes="100vw" className="object-cover" />
              </div>

              <div
                className={`rounded-xl border border-white/70 bg-background-color/95 p-5 shadow-lg transition-opacity duration-500 motion-reduce:transition-none sm:p-7 ${
                  active === i ? "md:opacity-100" : "md:opacity-40"
                }`}
              >
                <h2 className="text-2xl font-bold text-text-color sm:text-3xl">{v.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-800">{v.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
