import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />

      
      <section className="h-screen flex flex-col items-center justify-center bg-zinc-950 gap-6">
        <p className="text-orange-400 tracking-[0.4em] text-sm uppercase">
          What We Do
        </p>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-widest text-center">
          WE BUILD DIGITAL<br />EXPERIENCES
        </h2>
        <p className="text-zinc-500 text-lg">
          Websites. Stores. Brands.
        </p>
      </section>
    </main>
  );
}