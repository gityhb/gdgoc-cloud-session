import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Hobbies from "@/components/Hobbies";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-6">
      <main className="mx-auto w-full max-w-3xl space-y-4 sm:space-y-5">
        <Hero />
        <About />
        <Projects />
        <Hobbies />
      </main>
      <Footer />
    </div>
  );
}
