
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Menu, X, HeartHandshake } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: '/', label: 'Início', end: true },
    { to: '/planos', label: 'Planos' },
    { to: '/servicos', label: 'Serviços' },
    { to: '/obituario', label: 'Homenagens' },
    { to: '/contato', label: 'Contato' },
  ];

  const estiloLink = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? 'text-primary font-semibold'
        : 'text-dark hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-primary/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">

            <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary transition-all duration-300">
              <HeartHandshake className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
            </div>

            <div>
              <span className="text-xl font-bold tracking-wide text-primary block">
                Eterna Saudade
              </span>

              <span className="text-xs text-gray-500 tracking-wider uppercase">
                Funerária & Assistência 24h
              </span>
            </div>

          </Link>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/" className="hover:text-amber-400 transition-colors">
              Início
            </Link>

            <Link to="/planos" className="hover:text-amber-400 transition-colors">
              Planos
            </Link>

            <Link to="/servicos" className="hover:text-amber-400 transition-colors">
              Serviços
            </Link>

            <Link to="/obituario" className="hover:text-amber-400 transition-colors">
              Homenagens / Obituário
            </Link>

            <Link to="/contato" className="hover:text-amber-400 transition-colors">
              Contato
            </Link>
          </nav>

          {/* Atendimento 24h */}
          <div className="hidden lg:flex items-center">

            <a
              href="tel:0800123456"
              className="flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <Phone className="w-4 h-4" />

              <span>Plantão 24h</span>
            </a>

          </div>

          {/* Botão Mobile */}
          <div className="md:hidden flex items-center">

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              className="p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors focus:outline-none"
            >
              {isOpen
                ? <X className="w-6 h-6" />
                : <Menu className="w-6 h-6" />
              }
            </button>

          </div>

        </div>

      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-primary/10 shadow-lg">

          <nav className="flex flex-col px-5 py-4 gap-1">

            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-dark hover:bg-primary/5 hover:text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-gray-100">

              <a
                href="tel:0800123456"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white w-full py-3 rounded-xl font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Plantão 24h</span>
              </a>

            </div>

          </nav>

        </div>
      )}

    </header>
  );
}
