
import React, { useState, useEffect } from 'react';
import {
  Flower2,
  Truck,
  Sparkles,
  Building,
  FileText,
  HeartHandshake,
  Search
} from 'lucide-react';

const icones = [
  Building,
  Truck,
  Flower2,
  Sparkles,
  FileText,
  HeartHandshake
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const buscarServicos = async () => {
      try {
        const response = await fetch('http://localhost:3000/servico');
        const data = await response.json();

        if (!response.ok) {
          if (response.status === 400) {
            setServices([]);
            return;
          }

          throw new Error(data.msg || 'Erro ao buscar serviços.');
        }

        setServices(data.data || []);

      } catch (err) {
        console.error('Erro ao buscar serviços:', err);
        setError('Não foi possível carregar os serviços.');
      } finally {
        setLoading(false);
      }
    };

    buscarServicos();
  }, []);

  const formatarValor = (valor) => {
    return Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const filteredServices = services.filter(service =>
    service.nome?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="servicos" className="py-24 bg-surface text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">
            Nossos Serviços
          </h2>

          <h3 className="mt-2 text-3xl sm:text-4xl font-bold text-heading">
            Suporte Integral e Humanizado
          </h3>

          <p className="mt-4 text-gray-600">
            Conheça nossos serviços e encontre o suporte necessário
            para cada momento.
          </p>

          <div className="relative mt-8">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-primary" />

            <input
              type="text"
              placeholder="Buscar serviço..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {loading && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Carregando serviços...
            </div>
          )}

          {!loading && error && (
            <div className="col-span-full text-center py-12 text-red-600">
              {error}
            </div>
          )}

          {!loading && !error && filteredServices.map((service, idx) => {
            const Icon = icones[idx % icones.length];

            return (
              <div
                key={service.id}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-card hover:shadow-hover hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                <h4 className="text-xl font-bold text-heading mb-3">
                  {service.nome}
                </h4>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.descricao || 'Descrição não disponível.'}
                </p>

                <p className="mt-5 text-primary font-semibold">
                  {formatarValor(service.valor)}
                </p>
              </div>
            );
          })}

          {!loading && !error && filteredServices.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Nenhum serviço encontrado.
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
