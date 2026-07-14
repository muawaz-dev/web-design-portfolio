// page.tsx
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-[#0A0D27]">
      <Hero />
      <ScrollStory />
      <Footer />
    </div>
  );
}