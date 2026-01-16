import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, Heart, Shield, Users, Trophy, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import schoolHeroImg from "@assets/school image.jpeg";
import leaderDirectorImg from "@assets/dierctor_pri.jpeg";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Hero Section */}
      <section className="relative h-[600px] sm:h-[700px] flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 z-0">
          <img
            src={schoolHeroImg}
            alt="Sharon Mission School campus"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase">Admissions Open for 2025-26</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white mb-4 leading-tight">
              Sharon Mission School
            </h1>
            <p className="text-base sm:text-lg text-slate-200 mb-6 max-w-2xl font-light">
              A place of learning &amp; values
            </p>

            <p className="text-lg sm:text-xl text-slate-200 mb-8 max-w-2xl font-light">
              Sharon Mission School provides quality education from Nursery to Class 8, focusing on academic excellence, moral values, and holistic development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm px-8 h-12 text-lg rounded-full">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights / Values */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Why Choose Sharon Mission?</h2>
            <p className="text-slate-600">We believe in education that goes beyond textbooks, fostering character and creativity in every child.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="w-8 h-8 text-primary" />}
              title="Academic Excellence"
              description="Comprehensive curriculum designed to foster critical thinking and love for learning."
            />
            <FeatureCard
              icon={<Heart className="w-8 h-8 text-rose-500" />}
              title="Moral Values"
              description="Instilling strong ethical values, discipline, and respect for others in every student."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-blue-500" />}
              title="Safe Environment"
              description="A secure, nurturing atmosphere where students feel supported to explore and grow."
            />
          </div>
        </div>
      </section>

      {/* Director's Highlight */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
              {/* Director Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 aspect-[3/4] lg:aspect-[4/5]">
                <img
                  src={leaderDirectorImg}
                  alt="Chandan Sir"
                  className="w-full h-full object-contain object-center p-4 sm:p-6"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                  <h3 className="text-white text-xl font-bold">Chandan Kumar</h3>
                  <p className="text-accent text-sm">Director &amp; Principal</p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">Leadership</div>
              <h2 className="text-4xl font-display font-bold text-slate-900">Guided by Vision & Experience</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Under the guidance of <strong>Chandan Sir</strong>, Sharon Mission School has become a beacon of quality education in Ekma. With his extensive experience running <em>Maa Science Institute</em>, he brings a unique blend of academic rigor and compassionate mentorship.
              </p>

              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary"><Star className="w-4 h-4" /></div>
                  <span className="text-slate-700 font-medium">Focus on holistic development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary"><Users className="w-4 h-4" /></div>
                  <span className="text-slate-700 font-medium">Personalized attention to every student</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-primary"><Trophy className="w-4 h-4" /></div>
                  <span className="text-slate-700 font-medium">Proven track record of success</span>
                </li>
              </ul>

              <div className="pt-6">
                <Link href="/about">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Read Director's Message
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard number="8+" label="Classes (Nursery-8)" />
            <StatCard number="15+" label="Expert Teachers" />
            <StatCard number="500+" label="Happy Students" />
            <StatCard number="100%" label="Success Rate" />
          </div>
        </div>
      </section>

    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="mb-6 bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="space-y-2">
      <div className="text-4xl sm:text-5xl font-bold font-display">{number}</div>
      <div className="text-green-100 font-medium">{label}</div>
    </div>
  );
}
