// app/page.tsx
import Header from "./components/Header";
import Hero from "./components/Hero";
import VideoSection from "./components/VideoSection";
import ComponentsGrid from "./components/ComponentsGrid"; // placeholder for your animated grid
import Footer from "./components/Footer";
import About2 from "./components/About2"; // placeholder for your second about section

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <VideoSection />

        <ComponentsGrid />
        <About2/>
      </main>
      <Footer />
    </>
  );
}
