'use client';

import { Link, Route, Routes, MemoryRouter } from 'react-router-dom';
import { useCounterStore } from '@/store/counter-store';

function Home() {
  return <p>react-router-dom home tab</p>;
}

function About() {
  return <p>react-router-dom about tab</p>;
}

function CounterWidget() {
  const { count, increment, decrement } = useCounterStore();

  return (
    <div className="flex items-center gap-2">
      <button onClick={decrement} className="rounded border px-2">
        -
      </button>
      <span>{count}</span>
      <button onClick={increment} className="rounded border px-2">
        +
      </button>
    </div>
  );
}

export default function RouterDemoPage() {
  return (
    <main className="flex flex-col gap-6 p-8">
      <h1 className="text-xl font-semibold">Setup check</h1>

      <section>
        <h2 className="font-medium">zustand</h2>
        <CounterWidget />
      </section>

      <section>
        <h2 className="font-medium">react-router-dom (nested widget)</h2>
        <MemoryRouter initialEntries={['/']}>
          <nav className="flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </MemoryRouter>
      </section>
    </main>
  );
}
