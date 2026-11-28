
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulação de envio.
    setSent(true);

    setTimeout(() => setSent(false), 5000);

    setForm({
      name: '',
      phone: '',
      message: ''
    });
  };

  return (
    <section
      id="contato"
      className="py-24 bg-surface border-t border-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Informações de contato */}
          <div>

            <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
              <MessageCircle className="w-4 h-4" />
              Fale conosco
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-heading leading-tight">
              Estamos prontos para te atender
            </h2>

            <p className="mt-4 text-gray-500 text-base leading-relaxed max-w-lg">
              Em momentos delicados, conte com nossa equipe humanizada.
              Tire suas dúvidas sobre planos preventivos ou solicite
              atendimento imediato.
            </p>

            {/* Contatos */}
            <div className="mt-10 space-y-7">

              {/* Telefone */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary">
                  <Phone className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-semibold text-heading">
                    Plantão 24 Horas
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    (00) 0000-0000 / (00) 90000-0000
                  </p>
                </div>
              </div>

              {/* E-mail */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary">
                  <Mail className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-semibold text-heading">
                    E-mail
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    contato@eternasaudade.com.br
                  </p>
                </div>
              </div>

              {/* Endereço */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary">
                  <MapPin className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-semibold text-heading">
                    Endereço
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Av. Principal das Flores, 1000 - Centro
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Formulário */}
          <div className="bg-white border border-primary/15 rounded-2xl p-6 sm:p-8 shadow-card">

            <div className="mb-7">
              <h3 className="text-2xl font-bold text-heading">
                Envie uma Mensagem
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Preencha os campos abaixo e entre em contato conosco.
              </p>
            </div>

            {/* Mensagem de sucesso */}
            {sent && (
              <div
                role="status"
                className="mb-6 p-4 bg-primary/10 border border-primary/20 text-primary rounded-xl text-sm font-medium"
              >
                Mensagem enviada com sucesso! Entraremos em contato em instantes.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Nome */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-gray-600 mb-2"
                >
                  Seu Nome
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full bg-surface border border-primary/20 rounded-xl px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="Nome completo"
                />
              </div>

              {/* Telefone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-semibold text-gray-600 mb-2"
                >
                  Telefone / WhatsApp
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full bg-surface border border-primary/20 rounded-xl px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="(00) 00000-0000"
                />
              </div>

              {/* Mensagem */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-gray-600 mb-2"
                >
                  Mensagem ou Solicitação
                </label>

                <textarea
                  id="contact-message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-surface border border-primary/20 rounded-xl px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>

              {/* Botão */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Mensagem</span>
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
