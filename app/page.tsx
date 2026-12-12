import Image from "next/image";
import type { Metadata } from 'next';
import Navbar from "../components/ui/navbar";
import Link from "next/dist/client/link";
import AboutScrolly from "../components/ui/about-scrolly";
import ContactForm from "../components/ui/contact-form";
export const metadata: Metadata = {
  title: "Heloistore",
  description: "A simple ecommerce store built with Next.js 13 and Tailwind CSS for laptops, desktops, and mobile devices.",
};
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-background-color">
      <Navbar />
      <div className="h-screen">
      <div className= "landing-image-container flex flex-col items-center justify-center pt-30 ">
        <div className= "image-row flex flex-wrap justify-center gap-5 ">
          {/* The width and height tags here are filler values to properly modify them edit the landing-image class in globals.css */}
          <Image src="/laptop-image.jpg" alt="Landing" className="landing-image" width={400} height={500} />
          <Image src="/laptop-image-2.jpg" alt="Landing" className="landing-image" width={400} height={500} />
          <Image src="/smart-watch.jpg" alt="Landing" className="landing-image" width={400} height={500} />
          <Image src="/phone-image.jpg" alt="Landing" className="landing-image" width={400} height={500} />
          {/* <Image src="/desktop-image.jpg" alt="Landing" className="landing-image" width={500} height={300} /> */}
        </div>
      </div>
      <div className="text-center mt-20">
        <h1 className="text-5xl font-bold text-text-color">All your tech needs in one place</h1>
      </div>
      </div>

      <section className= "categories-section flex items-center justify-center gap-25 bg-gradient-to-b from-primary-color to-secondary-color w-screen py-10">
          <div className="category-container">
            <button className="category-button">
              <Link href={{ pathname: '/shop', query: { category: 'desktops' } }}>
              
              <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
              <h2 className="section-header">Desktops</h2>
              <p className = "shop-button">shop now</p>
            </Link>
            
            </button>
          </div>
          
          
          <div className="category-container">
            <button className="category-button">
              <Link href={{ pathname: '/shop', query: { category: 'laptops' } }}>
              
              <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
              <h2 className="section-header">Laptops</h2>
              <p className = "shop-button">shop now</p>
            </Link>
            
            </button>
          </div>

          <div className="category-container">
            <button className="category-button">
              <Link href={{ pathname: '/shop', query: { category: 'phones' } }}>
              
              <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
              <h2 className="section-header">Phones</h2>
              <p className = "shop-button">shop now</p>
            </Link>
            
            </button>
          </div>

          <div className="category-container">
            <button className="category-button">
              <Link href={{ pathname: '/shop', query: { category: 'smart-watches' } }}>
              
              <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
              <h2 className="section-header">Smart Watches</h2>
              <p className = "shop-button">shop now</p>
            </Link>
            
            </button>
          </div>
      </section>
      <AboutScrolly />

      <section className= "reviews-section">

      </section>
      <section className= "top-products-section">
        
      </section>
      <section className = "contact us">

      <div className="contact-us-container flex flex-col items-center justify-center gap-5 py-10">
        <h2 className="section-header">Contact Us</h2>
        <p className="contact-us-text text-center">Looking for a custom built pc/laptop or need assistance? Our dedicated support team is here to help. Reach out to us via  our online contact form, and we&apos;ll respond promptly to ensure your shopping experience is smooth and enjoyable.</p>

        <ContactForm />

       
      </div>
      </section>
      <section className="FAQs-section w-screen py-10 ">
        <div className="FAQs-container flex flex-col items-center justify-center gap-5">
          <h2 className="section-header">Frequently Asked Questions</h2>
          <p className="FAQs-text text-center">Have questions about our products, shipping, or returns? Check out our FAQs section for quick answers to common inquiries. If you can&apos;t find what you&apos;re looking for, feel free to reach out to our support team for personalized assistance.</p>
        </div>
      </section>


      <section className="footer-section w-screen py-10 border-t border-t-3">
        <div className="footer-container flex flex-col items-center justify-center gap-5">
          <h2 className="section-header">Helios</h2>
          <p className="footer-text text-center">© 2024 Helios. All rights reserved.</p>
        </div>

      </section>
      
    </main>
  );
}
