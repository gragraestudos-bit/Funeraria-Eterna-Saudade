
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Plans from './components/Plans';
import Services from './components/Services';
import Obituary from './components/Obituary';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './App.css';

export default function App() {
  return (
    <div className="app min-h-screen bg-surface text-dark font-sans">
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
                <Obituary />
                <Contact />
              </>
            }
          />

          <Route path="/planos" element={<Plans />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/obituario" element={<Obituary />} />
          <Route path="/contato" element={<Contact />} />

          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl font-bold text-heading">
                  Página não encontrada
                </h2>
                <p className="mt-3 text-gray-600">
                  O endereço que você acessou não existe.
                </p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
