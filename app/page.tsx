import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "../components/ui/navbar";
import AboutScrolly from "../components/ui/about-scrolly";
import ReviewsSection from "../components/ui/reviews-section";
import ContactForm from "../components/ui/contact-form";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";
import { cacheLife, cacheTag } from 'next/cache'
export const metadata: Metadata = {
  title: "Heloistore",
  description: "A simple ecommerce store built with Next.js 13 and Tailwind CSS for laptops, desktops, and mobile devices.",
};

const heroImages = [
  { src: "/laptop-image.jpg", alt: "Featured laptop" },
  { src: "/laptop-image-2.jpg", alt: "Featured laptop, second model" },
  { src: "/smart-watch.jpg", alt: "Smart watch" },
  { src: "/phone-image.jpg", alt: "Smartphone" },
];

const categories = [
  { slug: "desktops", label: "Desktops", src: "/desktop-image.jpg" },
  { slug: "laptops", label: "Laptops", src: "/laptop-image.jpg" },
  { slug: "phones", label: "Phones", src: "/phone-image.jpg" },
  { slug: "smart-watches", label: "Smart Watches", src: "/smart-watch.jpg" },
];

const faqs = [
  { q: "What is your return policy?", a: "Our return policy allows you to return products within 30 days of purchase. Please ensure that the items are in their original condition and packaging. For more details, please refer to our full return policy on our website." },
  { q: "Do you offer international shipping?", a: "Yes, we offer international shipping to select countries. Shipping fees and delivery times may vary based on the destination. Please check our shipping policy for more information on international shipping options." },
  { q: "How can I track my order?", a: "Once your order has been shipped, you will receive a confirmation email with a tracking number. You can use this tracking number to monitor the status of your shipment through our website or the carrier’s tracking portal." },
];

export default function Home() {
  const year = getCurrentYear(); // Call the async function to get the current year
  return (
    <main className="flex min-h-screen flex-col items-center bg-background-color">
      <Navbar />

      {/* Hero */}
      <div className="w-full pb-16">
        <div className="landing-image-container flex flex-col items-center justify-center pt-30">
          <div className="image-row">
            {heroImages.map((img) => (
              <Image key={img.src} src={img.src} alt={img.alt} className="landing-image" width={400} height={500} />
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center px-6 text-center">
          <h1 className="max-w-4xl font-header text-4xl leading-tight text-text-color md:text-6xl">
            All your tech needs in <span className="highlight">one place</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-text-color/80">
            Laptops, desktops, phones and smart watches, with custom builds and a support team ready to help you choose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="btn-primary">Shop now</Link>
            <Link href="#contact" className="btn-secondary">Request a custom build</Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section id="categories" className="categories-section w-full bg-gradient-to-b from-primary-color to-secondary-color px-6 py-16">
        <h2 className="section-header text-center">Shop by category</h2>
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={{ pathname: "/shop", query: { category: c.slug } }}
              className="category-link group flex flex-col items-center"
            >
              <Image src={c.src} alt={`${c.label} category`} className="category-image" width={500} height={500} />
              <h3 className="mt-6 font-header text-xl text-text-color">{c.label}</h3>
              <span className="shop-button">Shop now</span>
            </Link>
          ))}
        </div>
      </section>

      <AboutScrolly />

      <ReviewsSection />

      <section className="top-products-section">

      </section>

      {/* Contact */}
      <section id="contact" className="contact-section w-full bg-surface-color px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="eyebrow">Contact us</p>
            <h2 className="section-header mt-3">Need a custom build or a hand choosing?</h2>
            <p className="mt-5 text-lg leading-relaxed text-text-color/80">
              Looking for a custom built pc/laptop or need assistance? Our dedicated support team is here to help. Reach out to us via our online contact form, and we&apos;ll respond promptly to ensure your shopping experience is smooth and enjoyable.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-text-color bg-background-color p-6 shadow-[6px_6px_0_0_var(--secondary-color)] md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="FAQs-section w-full px-6 py-16 md:py-20">
        <h2 className="section-header text-center">Frequently asked questions</h2>
        <div className="mx-auto mt-10 grid max-w-6xl items-start gap-5 md:grid-cols-3">
          {faqs.map((f) => (
            <Collapsible
              key={f.q}
              className="rounded-xl border-2 border-text-color bg-surface-color shadow-[4px_4px_0_0_var(--primary-color)]"
            >
              <CollapsibleTrigger className="group flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-semibold text-text-color">
                {f.q}
                <FontAwesomeIcon icon={faAnglesDown} className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-5 pb-5 text-sm leading-relaxed text-text-color/80">
                {f.a}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section w-full bg-deep-color text-background-color">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-header text-2xl text-primary-color">Helios</p>
            <p className="mt-2 max-w-xs text-sm text-background-color/70">Laptops, desktops, phones and smart watches in one place.</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            <Link href="/shop" className="hover:text-primary-color">Shop</Link>
            <Link href="#categories" className="hover:text-primary-color">Categories</Link>
            <Link href="#reviews" className="hover:text-primary-color">Reviews</Link>
            <Link href="#contact" className="hover:text-primary-color">Contact</Link>
            <Link href="#faq" className="hover:text-primary-color">FAQs</Link>
          </nav>
        </div>
        <div className="border-t border-background-color/15 px-6 py-5 text-center text-xs text-background-color/60">
          © {year} Helios. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max")
  return new Date().getFullYear();  
}