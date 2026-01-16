import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import directorImg from "@assets/dierctor_pri.jpeg";
import schoolHeroImg1 from "@assets/1.jpeg";
import schoolHeroImg2 from "@assets/2.jpeg";
import schoolHeroImg3 from "@assets/3.jpeg";
import schoolHeroImg4 from "@assets/4.jpeg";

const schoolImages = [schoolHeroImg1, schoolHeroImg2, schoolHeroImg3, schoolHeroImg4];

function LegacyImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % schoolImages.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const goTo = (index: number) => {
    setCurrent((index + schoolImages.length) % schoolImages.length);
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div
        className="relative w-full h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg bg-slate-100"
      >
        <div className="w-full h-full">
          {schoolImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Sharon Mission School view ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-contain object-center rounded-2xl transition-opacity duration-700 ease-in-out ${index === current ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(current - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow flex items-center justify-center text-sm"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow flex items-center justify-center text-sm"
        >
          ›
        </button>

        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
          {schoolImages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all ${index === current ? "w-5 bg-emerald-500" : "w-2 bg-white/60"
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DirectorImageUploader() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-32 h-32 sm:w-48 sm:h-48 shrink-0 rounded-full overflow-hidden border-4 border-emerald-300/80 shadow-lg bg-emerald-50/60 flex items-center justify-center">
        <img
          src={directorImg}
          alt="Director"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-primary/10 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-display font-bold mb-4 inline-flex flex-wrap items-baseline justify-center gap-2 text-slate-900"
          >
            <span className="uppercase tracking-[0.25em] text-xs sm:text-sm text-emerald-700">
              About
            </span>
            <span className="relative inline-block px-1 sm:px-2 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-400 bg-clip-text text-transparent">
              Sharon Mission School
              <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-300 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </span>
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Dedicated to nurturing young minds in Ekma since our inception.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-20 sm:space-y-24">
        {/* School Profile */}
        <section className="rounded-3xl shadow-xl border border-emerald-100/80 bg-white px-5 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">
                Our Legacy &amp; Mission
              </h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Sharon Mission School is a premier educational institution in Ekma,
                Chhapra, providing quality education from Nursery to Class 8. We are
                committed to creating a learning environment that is challenging,
                supportive, and inclusive.
              </p>
              <p className="text-slate-700 mb-6 leading-relaxed">
                Our mission is to empower students with knowledge, skills, and
                values that will enable them to become responsible citizens and
                leaders of tomorrow. We believe in a balanced approach to education
                that emphasizes academic rigor, character development, and physical
                well-being.
              </p>

              <div className="space-y-3 mt-8">
                {[
                  "Experienced Faculty",
                  "Modern Teaching Methods",
                  "Focus on Discipline",
                  "Safe Campus",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 md:order-2">
              <LegacyImageSlider />
            </div>
          </div>
        </section>

        {/* Director's Message */}
        <section className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-emerald-100/80 shadow-lg">
          <div className="flex flex-col md:flex-row gap-8 sm:gap-12 items-start">
            <DirectorImageUploader />
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-2">
                Director&apos;s Message
              </h3>
              <p className="text-primary font-medium mb-6">
                Chandan Kumar (Chandan Sir)
              </p>

              <div className="prose prose-slate max-w-none text-slate-600">
                <p>
                  &quot;Education is not just about filling a bucket, but lighting
                  a fire. At Sharon Mission School, we strive to ignite that spark
                  of curiosity in every child.&quot;
                </p>
                <p>
                  With my experience running the <strong>Maa Science Institute</strong> for
                  higher grades, I understand exactly what foundational skills
                  students need in their early years to succeed later in life. We
                  have built a curriculum that bridges the gap between primary
                  education and higher academic challenges.
                </p>
                <p>
                  I invite you to join our family and witness the transformation
                  in your child.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <p className="font-handwriting text-2xl text-slate-800">
                  Chandan Kumar
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
