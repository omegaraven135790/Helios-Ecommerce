import Image from "next/image";
import type { Metadata } from 'next';
import Navbar from "../components/ui/navbar";
export const metadata: Metadata = {
  title: "Heloistore",
  description: "A simple ecommerce store built with Next.js 13 and Tailwind CSS for laptops, desktops, and mobile devices.",
};
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-background-color">
      <Navbar />
      <div className="h-screen">
      <div className= "landing-image-container flex flex-col items-center justify-center pt-20 ">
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
          <button className="category-button">
            <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
          </button>
          <button className="category-button">
            <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
          </button>
          <button className="category-button">
            <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
          </button>
          <button className="category-button">
            <Image src="/desktop-image.jpg" alt="Laptop" className="category-image" width={500} height={200} />
          </button>
      </section>
    </main>
  );
}
