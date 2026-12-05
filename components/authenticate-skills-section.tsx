import Image from "next/image";
import Reveal from "@/components/reveal";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Reveal from="left" className="w-full md:w-1/3">
            <div className="relative h-[420px]">
            <div className="absolute bottom-0 right-0 w-[75%] h-[80%] animate-float-delay-1">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in a server room"
                width={350}
                height={520}
                className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="absolute top-0 left-0 w-[75%] h-[80%] animate-float">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={520}
                className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            </div>
          </Reveal>

          <Reveal className="w-full md:w-1/3 text-center">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </Reveal>

          <Reveal from="right" className="w-full md:w-1/3">
            <div className="relative h-[420px]">
            <div className="absolute bottom-0 left-0 w-[75%] h-[80%] animate-float-delay-2">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional at a desk"
                width={350}
                height={520}
                className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="absolute top-0 right-0 w-[75%] h-[80%] animate-float-delay-1">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional taking notes"
                width={350}
                height={520}
                className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
