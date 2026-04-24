import CarGrid from '@/components/CarGrid';
import Header from '@/components/Header';
import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <CarGrid />
    </main>
  );
}
