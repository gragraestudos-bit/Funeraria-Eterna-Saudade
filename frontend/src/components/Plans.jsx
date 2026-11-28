import React from 'react';
import { Check, Shield, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plansData = [
  {
    name: "Plano Essencial",
    price: "R$ 49,90",
    period: "/mês",
    description: "Cobertura fundamental com dignidade e assistência completa para o momento necessário.",
    features: [
      "Urna padrão luxo",
      "Ornamentação com flores naturais da época",
      "Véu e paramentos",
      "Translado até 100km",
      "Assistência burocrática e certidão de óbito"
    ],
    popular: false
  },
  {
    name: "Plano Familiar Premium",
    price: "R$ 89,90",
    period: "/mês",
    description: "Proteção completa para o titular e dependentes diretos com vantagens exclusivas.",
    features: [
      "Urna especial com visor",
      "Ornamentação nobre com flores nobres",
      "Coroa de flores inclusa",
      "Translado sem limite de quilometragem",
      "Sala de velório VIP",
      "Cremação opcional inclusa"
    ],
    popular: true
  },
  {
    name: "Plano Sênior / Individual",
    price: "R$ 129,90",
    period: "/mês",
    description: "Plano personalizado para terceira idade sem carência prolongada.",
    features: [
      "Sem limite de idade para adesão",
      "Urna de alto padrão",
      "Serviço de buffet para velório",
      "Translado aéreo e terrestre",
      "Atendimento prioritário e personalizado"
    ],
    popular: false
  }
];

export default function Plans() {
  return (
    <section
      id="planos"
      className="py-24 bg-surface border-t border-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
            <Shield className="w-4 h-4" />
            Prevenção e segurança
          </div>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-heading">
            Planos de Assistência Funerária
          </h2>

          <p className="mt-4 text-gray-500 leading-relaxed">
            Garanta tranquilidade para você e sua família antecipando
            momentos difíceis com parcelas que cabem no seu orçamento.
          </p>
        </div>

        {/* Cartões dos planos */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plansData.map((plan, idx) => (
            <article
              key={idx}
              className={`relative bg-white rounded-2xl p-8 border flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-hover ${
                plan.popular
                  ? 'border-primary shadow-card ring-1 ring-primary/20 md:scale-[1.03] z-10'
                  : 'border-primary/15 shadow-sm hover:border-primary/40'
              }`}
            >

              {/* Identificação do plano popular */}
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider whitespace-nowrap shadow-md">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  Mais escolhido
                </span>
              )}

              <div>

                {/* Nome */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2.5 rounded-xl ${
                    plan.popular ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                  }`}>
                    <Shield className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-bold text-heading">
                    {plan.name}
                  </h3>
                </div>

                {/* Descrição */}
                <p className="text-gray-500 text-sm leading-relaxed mt-4 min-h-[60px]">
                  {plan.description}
                </p>

                {/* Preço */}
                <div className="mt-7 flex items-baseline">
                  <span className="text-4xl font-bold tracking-tight text-primary">
                    {plan.price}
                  </span>

                  <span className="ml-1 text-sm text-gray-400">
                    {plan.period}
                  </span>
                </div>

                {/* Benefícios */}
                <div className="mt-8 pt-6 border-t border-primary/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-5">
                    O que está incluso
                  </p>

                  <ul className="space-y-4 text-sm text-gray-600">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10">
                          <Check className="w-3.5 h-3.5 text-primary" />
                        </span>

                        <span className="leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Botão */}
              <div className="mt-10">
              <Link
              to="/contato"
              className={`flex items-center justify-center gap-2 w-full text-center py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 ${
                plan.popular
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              Contratar Plano
            </Link>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
