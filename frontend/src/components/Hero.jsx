
import React from 'react';
import { ShieldCheck, Clock, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-surface text-dark py-24 lg:py-32 overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#55cfc2_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">

          {/* Selo de acolhimento */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-primary text-sm font-semibold mb-6">
            <Heart className="w-4 h-4" />
            <span>Acolhimento e respeito em todos os momentos</span>
          </div>

          {/* Título */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-heading leading-tight">
            Amparo e dignidade para honrar quem você ama.
          </h1>

          {/* Descrição */}
          <p className="mt-6 text-lg sm:text-xl text-gray-600 font-normal leading-relaxed">
            Estamos ao seu lado 24 horas por dia, oferecendo suporte completo,
            atendimento humanizado e assistência funerária integral com total
            transparência.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>Atendimento Urgente</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/planos"
              className="flex items-center justify-center gap-2 bg-white hover:bg-primary/5 text-primary border border-primary/30 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
              Conhecer Planos
            </Link>
          </div>


          {/* Diferenciais */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-primary/20">

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 p-2.5 bg-primary/10 rounded-xl">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-gray-600 font-medium">
                Atendimento 24h todos os dias
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 p-2.5 bg-primary/10 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-gray-600 font-medium">
                Translado nacional e estadual
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 p-2.5 bg-primary/10 rounded-xl">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-gray-600 font-medium">
                Suporte psicológico e burocrático
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
