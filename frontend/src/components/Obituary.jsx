
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Search, Heart, UserRound } from 'lucide-react';

export default function Obituary() {
    const [obituaries, setObituaries] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const buscarFunerais = async () => {
            try {
                const response = await fetch('http://localhost:3000/funeral');
                const data = await response.json();

                if (!response.ok) {
                    if (
                        response.status === 400 &&
                        data.msg?.includes('Não foi encontrado')
                    ) {
                        setObituaries([]);
                        return;
                    }

                    throw new Error(data.msg || 'Erro ao buscar os funerais.');
                }

                setObituaries(data.Funerais || []);

            } catch (err) {
                console.error('Erro ao buscar funerais:', err);
                setError('Não foi possível carregar os registros.');
            } finally {
                setLoading(false);
            }
        };

        buscarFunerais();
    }, []);

    // Calcula a idade na data do falecimento.
    const calcularIdade = (nascimento, falecimento) => {
        if (!nascimento || !falecimento) return null;

        const [anoN, mesN, diaN] = nascimento.split('-').map(Number);
        const [anoF, mesF, diaF] = falecimento.split('-').map(Number);

        let idade = anoF - anoN;

        if (
            mesF < mesN ||
            (mesF === mesN && diaF < diaN)
        ) {
            idade--;
        }

        return idade;
    };

    // Formata as datas recebidas do PostgreSQL.
    const formatarData = (data) => {
        if (!data) return 'Data não informada';

        const valor = String(data).substring(0, 10);

        let ano, mes, dia;

        if (valor.includes('-')) {
            [ano, mes, dia] = valor.split('-');
        } else if (valor.includes('/')) {
            [dia, mes, ano] = valor.split('/');
        } else {
            return 'Data inválida';
        }

        const anoNumero = Number(ano);
        const mesNumero = Number(mes);
        const diaNumero = Number(dia);

        const dataFormatada = new Date(
            anoNumero,
            mesNumero - 1,
            diaNumero
        );

        // Evita aceitar datas inexistentes, como 31/02.
        if (
            Number.isNaN(dataFormatada.getTime()) ||
            dataFormatada.getFullYear() !== anoNumero ||
            dataFormatada.getMonth() !== mesNumero - 1 ||
            dataFormatada.getDate() !== diaNumero
        ) {
            return 'Data inválida';
        }

        return dataFormatada.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    const filteredObituaries = obituaries.filter(item =>
        item.nome_falecido
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (
        <section
            id="obituario"
            className="py-24 bg-white border-t border-primary/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Cabeçalho */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
                            <Heart className="w-4 h-4" />
                            Homenagens e notas
                        </div>

                        <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-heading">
                            Falecimentos Recentes
                        </h2>

                        <p className="mt-3 text-gray-500 text-base max-w-xl leading-relaxed">
                            Um espaço de respeito e homenagem. Acompanhe as
                            informações dos falecimentos e funerais.
                        </p>
                    </div>

                    {/* Busca */}
                    <div className="w-full md:w-80">
                        <label
                            htmlFor="buscar-falecido"
                            className="block text-sm font-medium text-gray-600 mb-2"
                        >
                            Buscar homenagem
                        </label>

                        <div className="relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />

                            <input
                                id="buscar-falecido"
                                type="text"
                                placeholder="Digite o nome..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-surface border border-primary/20 rounded-xl pl-10 pr-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Registros */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Carregamento */}
                    {loading && (
                        <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500">
                            <div className="w-9 h-9 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="text-sm">Carregando registros...</p>
                        </div>
                    )}

                    {/* Erro */}
                    {!loading && error && (
                        <div className="col-span-full flex flex-col items-center justify-center py-14 px-6 bg-red-50 border border-red-100 rounded-2xl text-center">
                            <p className="text-red-600 font-medium">{error}</p>
                        </div>
                    )}

                    {/* Lista de falecimentos */}
                    {!loading && !error && filteredObituaries.map((item) => {
                        const idade = calcularIdade(
                            item.data_nascimento_falecido,
                            item.data_morte_falecido
                        );

                        return (
                            <article
                                key={item.id}
                                className="bg-surface border border-primary/15 rounded-2xl p-6 sm:p-7 hover:border-primary/40 hover:shadow-card transition-all duration-300"
                            >
                                {/* Nome e data */}
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                                    <div className="flex items-start gap-3">
                                        <div className="flex-shrink-0 p-3 bg-primary/10 rounded-xl">
                                            <UserRound className="w-6 h-6 text-primary" />
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-heading">
                                                {item.nome_falecido}
                                            </h3>

                                            {idade !== null && idade >= 0 && (
                                                <span className="text-sm text-gray-500 mt-1 block">
                                                    {idade} anos
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <span className="self-start text-xs font-semibold bg-primary/10 text-primary px-3 py-2 rounded-full">
                                        {formatarData(item.data_morte_falecido)}
                                    </span>
                                </div>

                                {/* Informações */}
                                <div className="mt-6 pt-5 border-t border-primary/10 space-y-4">

                                    <div className="flex items-start gap-3 text-sm text-gray-600">
                                        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />

                                        <div>
                                            <span className="block text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">
                                                Local
                                            </span>
                                            <span>
                                                {item.local || 'Local não informado'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 text-sm text-gray-600">
                                        <Calendar className="w-5 h-5 text-primary flex-shrink-0" />

                                        <div>
                                            <span className="block text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">
                                                Data do funeral
                                            </span>
                                            <span>
                                                {formatarData(item.data_evento)}
                                            </span>
                                        </div>
                                    </div>

                                </div>
                            </article>
                        );
                    })}

                    {/* Nenhum resultado */}
                    {!loading && !error && filteredObituaries.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center text-center py-16 px-6 bg-surface border border-primary/10 rounded-2xl">
                            <div className="p-4 bg-primary/10 rounded-full mb-4">
                                <Search className="w-7 h-7 text-primary" />
                            </div>

                            <h3 className="text-lg font-semibold text-heading">
                                {searchTerm
                                    ? 'Nenhum registro encontrado'
                                    : 'Nenhum falecimento registrado'}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500 max-w-md">
                                {searchTerm
                                    ? 'Não encontramos homenagens com esse nome. Tente pesquisar novamente.'
                                    : 'No momento, não há registros disponíveis.'}
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
}
