import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/home/Hero";
import GradeSection from "@/components/home/GradeSection";
import Subjects from "@/components/home/Subjects";
import PopularTeachers from "@/components/home/PopularTeachers";
import Statistics from "@/components/home/Statistics";
import Reviews from "@/components/home/Reviews";
import Footer from "@/components/home/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="bg-slate-50">
        <Hero />
        <GradeSection />
        <Subjects />
        <PopularTeachers />
        <Statistics />
        <Reviews />
      </main>

      <Footer />
    </>
  );
}