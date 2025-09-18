// /app/hospital/[slug]/page.tsx
'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // arrow icons
import AboutSection from './component/AboutSection';
import Banner from './component/Banner';
import ContactSection from './component/ContactSection';
import Footer from './component/FooterSection';
import HeroSection from './component/HeroSection';
import LocationsSection from './component/LocationsSection';
import ServicesSection from './component/ServicesSection';
import Testimonial from './component/Testimonial';

const Page = () => {
  // ✅ Each video has a link + content
  const videos = [
    {
      src: "https://www.youtube.com/embed/TNoydh6wszw",
      title: "CurePlus Hospitals – Stories of Healing & Hope",
      subheading: "Delivering Expert, Affordable Healthcare Across Karnataka",
      description:
        "CurePlus Hospitals is transforming rural healthcare in Karnataka with accessible, quality care that changes lives."
    },
    {
      src: "https://www.youtube.com/embed/9kKsxSGWYDM",
      title: "A New Chapter for CurePlus Hospitals",
      subheading: "Continuing the Legacy of Care for Generations.",
      description:
        "Construction of our new CurePlus Hospital has begun, reinforcing our commitment to advanced, compassionate healthcare for generations to come."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <HeroSection />
      <AboutSection />

      {/* ✅ Video Card with Title, Subheading, Description */}
      <div className="flex justify-center my-10">
        <div className="relative w-[90%] max-w-4xl bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-2">
            {videos[currentIndex].title}
          </h2>
          <h3 className="text-lg text-gray-600 text-center mb-4">
            {videos[currentIndex].subheading}
          </h3>
          <p className="text-gray-700 text-center mb-6">
            {videos[currentIndex].description}
          </p>

          <div className="aspect-video rounded-lg overflow-hidden relative">
            <iframe
              key={currentIndex}
              className="w-full h-full"
              src={videos[currentIndex].src}
              title={`Vlog Video ${currentIndex + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            {/* Left Arrow */}
            <button
              onClick={handlePrev}
              className="absolute top-1/2 left-3 -translate-y-1/2 bg-gray-800/70 text-white p-2 rounded-full hover:bg-gray-900"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Right Arrow */}
            <button
              onClick={handleNext}
              className="absolute top-1/2 right-3 -translate-y-1/2 bg-gray-800/70 text-white p-2 rounded-full hover:bg-gray-900"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      <ServicesSection />
      <LocationsSection />
      <Banner />
      <Testimonial />
      <ContactSection />
      <Footer />
    </>
  );
};

export default Page;
