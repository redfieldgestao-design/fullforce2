
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  BarChart3, 
  Target, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Mail, 
  MessageSquare, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  ArrowUpRight,
  Search,
  Calendar,
  XCircle
} from 'lucide-react';

const FullForceApp = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-['Inter',sans-serif] selection:bg-blue-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] rounded-full bg-emerald-500/5 blur-[100px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-transform">
              <Zap className="text-white fill-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">FULL<span className="text-blue-500 font-extrabold">FORCE</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#solucoes" className="hover:text-white transition-colors">Soluções</a>
            <a href="#metodo" className="hover:text-white transition-colors">Nosso Método</a>
            <a href="#resultados" className="hover:text-white transition-colors">Resultados</a>
            <button className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-full hover:bg-white/10 transition-all active:scale-95 text-white">
              Login
            </button>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] active:scale-95">
              Consultoria Gratuita
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Inteligência em Prospecção B2B
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              Sua máquina de vendas na <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">velocidade máxima</span>.
            </h1>
            <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
              Assumimos a ponta do seu funil. Entregamos reuniões qualificadas com decisores de alto nível para que seu time foque apenas em fechar contratos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-blue-500 transition-all shadow-[0_20px_40px_-15px_rgba(37,99,235,0.4)] active:scale-95">
                Construir minha Máquina
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-white/10 transition-all active:scale-95">
                Conhecer Resultados
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-4 border-t border-white/5">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="Client" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                Líderes de <span className="text-slate-300 font-bold">Mercado B2B</span> confiam na Full Force.
              </p>
            </div>
          </div>

          {/* Visual Dashboard Mockup */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-400 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative bg-slate-900/50 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 shadow-2xl overflow-hidden">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-sm font-medium text-slate-400 uppercase tracking-widest">Growth Analytics</h3>
                  <div className="text-2xl font-bold mt-1">Pipeline Performance</div>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="text-xs text-slate-500 uppercase">Leads Ativos</div>
                  <div className="text-2xl font-bold text-blue-400">1,284</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="text-xs text-slate-500 uppercase">Conv. Agendamento</div>
                  <div className="text-2xl font-bold text-emerald-400">14.2%</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-2">Feed de Atividades</div>
                {[
                  { text: 'Novo Agendamento: Diretor de TI - LogX', time: 'Há 2 min', type: 'success' },
                  { text: 'MQL Qualificado: Gerente Comercial - SaaS Prime', time: 'Há 15 min', type: 'info' },
                  { text: 'Aprovação de Filtro ICP: Indústria Alfa', time: 'Há 1h', type: 'info' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-950/40 p-3 rounded-lg flex items-center justify-between text-[11px] border border-white/5">
                    <span className="text-slate-300">{item.text}</span>
                    <span className="text-slate-500 italic">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section: "O Velho Comercial vs Full Force" */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-sm italic mb-4">Eficiência Máxima</h2>
            <h3 className="text-4xl font-bold">Por que o modelo tradicional está <span className="text-red-400">quebrado?</span></h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-500/5 border border-red-500/10 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
                <XCircle className="w-24 h-24 text-red-500" />
              </div>
              <h4 className="text-xl font-bold mb-6 text-red-400">Time Interno Convencional</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-400 text-sm">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Closers gastando 70% do tempo prospectando em vez de fechar.
                </li>
                <li className="flex gap-3 text-slate-400 text-sm">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Alta rotatividade de SDRs e custo elevado de treinamento.
                </li>
                <li className="flex gap-3 text-slate-400 text-sm">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Volume de agendamentos inconsistente (Montanha-russa).
                </li>
              </ul>
            </div>

            <div className="bg-emerald-500/5 border border-emerald-500/10 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-24 h-24 text-emerald-500" />
              </div>
              <h4 className="text-xl font-bold mb-6 text-emerald-400">Com a Full Force</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  Seus vendedores focam apenas em reuniões com decisores.
                </li>
                <li className="flex gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  Acesso a tecnologias de prospecção de ponta sem custos extras.
                </li>
                <li className="flex gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  Previsibilidade real: X reuniões qualificadas por mês garantidas.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section (Nosso Método) */}
      <section id="metodo" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-sm italic">O Método</h2>
              <h3 className="text-5xl font-bold">A engenharia por trás da sua <span className="text-blue-500">escala</span>.</h3>
              <p className="text-slate-400 text-lg">
                Não usamos "scripts prontos". Criamos fluxos de prospecção personalizados que falam a língua do seu ICP (Perfil de Cliente Ideal).
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Mapeamento Cirúrgico", desc: "Identificamos onde seus melhores clientes estão escondidos.", icon: <Search /> },
                  { title: "Abordagem Persuasiva", desc: "Copywriting de alta conversão focado em gerar curiosidade e autoridade.", icon: <MessageSquare /> },
                  { title: "Qualificação Rigorosa", desc: "SDRs filtram leads por BANT (Budget, Authority, Need, Timeline).", icon: <ShieldCheck /> },
                  { title: "Hand-off Perfeito", desc: "A reunião cai na agenda do seu vendedor com todo o contexto do lead.", icon: <Calendar /> },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group cursor-default">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-600/40 transition-all text-blue-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold group-hover:text-blue-400 transition-colors">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
               <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full"></div>
               <img 
                 src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                 alt="SDR Team" 
                 className="rounded-[3rem] border border-white/10 shadow-2xl relative z-10 opacity-80"
               />
               <div className="absolute -bottom-8 -right-8 bg-slate-900 border border-white/10 p-6 rounded-3xl shadow-2xl z-20 max-w-[240px]">
                 <TrendingUp className="text-emerald-500 w-10 h-10 mb-4" />
                 <div className="text-2xl font-bold">92%</div>
                 <div className="text-xs text-slate-500 uppercase tracking-widest">Taxa de fit dos leads entregues</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section id="solucoes" className="py-24 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-sm italic">Soluções Full Force</h2>
            <h3 className="text-4xl md:text-5xl font-bold italic">Blindamos sua operação comercial</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="w-8 h-8 text-blue-500" />,
                title: "SDR as a Service",
                desc: "Time de pré-vendas 100% dedicado, treinado e gerenciado por nós. Escala imediata sem passivos trabalhistas.",
                cta: "Contratar Squad"
              },
              {
                icon: <Zap className="w-8 h-8 text-emerald-500" />,
                title: "Inbound Boost",
                desc: "Qualificamos os leads que chegam pelo seu site em menos de 5 minutos. Não deixe oportunidades esfriarem.",
                cta: "Acelerar Inbound"
              },
              {
                icon: <Globe className="w-8 h-8 text-purple-500" />,
                title: "Account Based Marketing",
                desc: "Foco total nas contas baleia. Criamos estratégias personalizadas para pescar os maiores peixes do seu setor.",
                cta: "Focar em Grandes Contas"
              }
            ].map((card, i) => (
              <div key={i} className="group relative bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/[0.08] transition-all hover:-translate-y-2">
                <div className="mb-6 bg-slate-900 rounded-2xl w-16 h-16 flex items-center justify-center border border-white/5 shadow-inner">
                  {card.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{card.title}</h4>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  {card.desc}
                </p>
                <button className="flex items-center gap-2 text-sm font-bold text-blue-400 group-hover:text-blue-300 transition-colors uppercase tracking-widest">
                  {card.cta} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 px-6 bg-blue-600/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h3 className="text-4xl font-bold italic">Filtramos os melhores, <br/> para os <span className="text-blue-500">melhores</span>.</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Nosso foco é em empresas B2B maduras. Se o seu Ticket Médio é alto e seu processo é complexo, somos o parceiro ideal.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {["Agências de Tecnologia", "SaaS Enterprise", "Indústrias B2B", "Serviços Premium"].map((tag, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 bg-slate-950/40 border border-white/5 rounded-xl text-sm font-medium">
                  <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-md shadow-2xl">
              <h4 className="text-2xl font-bold mb-2">Diagnóstico Gratuito</h4>
              <p className="text-slate-500 text-sm mb-8">Nossa análise é personalizada para o seu setor.</p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Nome" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500/50 transition-colors" />
                  <input type="text" placeholder="Cargo" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500/50 transition-colors" />
                </div>
                <input type="email" placeholder="E-mail Corporativo" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500/50 transition-colors" />
                <select className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500/50 transition-colors text-slate-400 appearance-none">
                  <option>Faturamento mensal</option>
                  <option>Até R$ 100k</option>
                  <option>R$ 100k - R$ 500k</option>
                  <option>R$ 500k - R$ 2M</option>
                  <option>Acima de R$ 2M</option>
                </select>
                <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-lg active:scale-[0.98] text-lg uppercase tracking-widest">
                  Solicitar Análise
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900/20 border border-white/10 rounded-[3rem] p-12 md:p-24 space-y-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] -mr-32 -mt-32"></div>
            <h3 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto leading-tight italic">
              Não deixe sua receita ao acaso. <br/> Assuma a <span className="text-blue-500">Força Total.</span>
            </h3>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Nossa agenda para onboarding deste mês está quase cheia. Garanta seu slot de diagnóstico agora.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="bg-blue-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-500 transition-all shadow-2xl active:scale-95 flex items-center gap-3">
                Agendar Consultoria <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="text-white fill-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold italic tracking-tighter">FULL<span className="text-blue-500">FORCE</span></span>
          </div>
          
          <div className="flex justify-center gap-8 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
            <a href="#" className="hover:text-blue-500 transition-colors">Cases</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Termos</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacidade</a>
          </div>

          <div className="text-sm text-slate-500 md:text-right">
            © 2024 Full Force Inteligência Comercial.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FullForceApp;
