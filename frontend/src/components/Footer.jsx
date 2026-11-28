
import React from 'react';
import { HeartHandshake, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-gray-500 border-t border-primary/15">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20">
              <HeartHandshake className="w-7 h-7 text-primary" />
            </div>

            <div>
              <span className="text-lg font-bold text-heading">
                Eterna Saudade
              </span>

              <p className="text-xs text-gray-400 tracking-wide">
                Assistência Funerária 24h
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
            <a href="#inicio" className="hover:text-primary transition-colors">
              Início
            </a>

            <a href="#planos" className="hover:text-primary transition-colors">
              Planos
            </a>

            <a href="#servicos" className="hover:text-primary transition-colors">
              Serviços
            </a>

            <a href="#obituario" className="hover:text-primary transition-colors">
              Obituário
            </a>

            <a href="#contato" className="hover:text-primary transition-colors">
              Contato
            </a>
          </nav>

          {/* Voltar ao topo */}
          <a
            href="#inicio"
            aria-label="Voltar ao início"
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Voltar ao topo
            <ArrowUp className="w-4 h-4" />
          </a>

        </div>

        {/* Divisor */}
        <div className="border-t border-primary/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-xs text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Funerária Eterna Saudade.
            Todos os direitos reservados.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-400">
            Feito com
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
            respeito e carinho.
          </p>

        </div>

      </div>
    </footer>
  );
}
