import { useState } from "react";
import { motion } from "framer-motion";
import img1 from "@assets/1.jpeg";
import img2 from "@assets/2.jpeg";
import img3 from "@assets/3.jpeg";
import img6 from "@assets/6.jpeg";
import img7 from "@assets/7.jpeg";
import img8 from "@assets/8.jpeg";
import img9 from "@assets/9.jpeg";
import img10 from "@assets/10.jpeg";
import img11 from "@assets/11.jpeg";
import img12 from "@assets/12.jpeg";
import img13 from "@assets/13.jpeg";
import img14 from "@assets/14.jpeg";
import img15 from "@assets/15.jpeg";
import img16 from "@assets/16.jpeg";

const images = [
  { src: img1, category: "Campus" },
  { src: img2, category: "Science Lab" },
  { src: img3, category: "Classrooms" },
  { src: img6, category: "Science Lab" },
  { src: img7, category: "Science Lab" },
  { src: img8, category: "Classrooms" },
  { src: img9, category: "Classrooms" },
  { src: img10, category: "Events" },
  { src: img11, category: "Events" },
  { src: img12, category: "Students" },
  { src: img13, category: "Students" },
  { src: img14, category: "Library" },
  { src: img15, category: "Library" },
  { src: img16, category: "Campus" },
  // A few AI/stock images to mix with real photos
  { src: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1200&auto=format&fit=crop", category: "Campus" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop", category: "Classrooms" },
  { src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop", category: "Events" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(images.map(img => img.category))];

  const filteredImages = filter === "All" 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Photo Gallery</h1>
          <p className="text-slate-600">A glimpse into our campus, classrooms, and student life.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredImages.map((img, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={index}
              className="relative group rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer"
            >
              <img 
                src={img.src} 
                alt={img.category} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium border border-white/50 px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
