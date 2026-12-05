import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Video hero */}
        <section className="relative w-full min-h-[520px] text-white overflow-hidden">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="max-w-7xl mx-auto px-6 pt-10 pb-[14vw] relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center min-h-[380px]">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Assessments in Secure Centers
                </h1>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all"
                >
                  Get Started
                </Link>
              </div>
              <div className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="Rotating globe"
                  width={500}
                  height={500}
                  className="w-full max-w-sm h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call center image, overlapping the bottom of the video */}
        <div className="relative -mt-[12vw] pointer-events-none" style={{ zIndex: 2 }}>
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1280}
            height={636}
            className="w-full max-w-5xl mx-auto h-auto"
          />
        </div>

        {/* SkillKwiz Tag - Positioned below the call center image */}
        <div className="relative" style={{ zIndex: 3 }}>
          <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block transform skew-x-12 -ml-4">
            <div className="transform -skew-x-12">
              <h2 className="text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>

          {/* Letter Carousel - Added right after the SkillKwiz tag */}
          <div className="mt-6 mb-6">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
