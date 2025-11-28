import React, { useState, useEffect } from 'react';
import { Icons } from './components/Icons';
import { ChatWidget } from './components/ChatWidget';
import { PHONE_DISPLAY, WHATSAPP_LINK, SERVICES, BENEFITS, CARE_GUIDE } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 pb-20 md:pb-0">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-serif text-rose-900 tracking-wide">
            Ana Paula Zacarias
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-stone-600">
            {['Início', 'Método', 'Benefícios', 'Cuidados', 'Contato'].map((item, idx) => {
               const ids = ['home', 'services', 'benefits', 'care', 'contact'];
               return (
                 <button 
                   key={idx} 
                   onClick={() => scrollTo(ids[idx])}
                   className="hover:text-rose-500 transition-colors uppercase text-xs"
                 >
                   {item}
                 </button>
               )
            })}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-rose-100">
           <div className="absolute -top-20 -right-20 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
           <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-rose-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
           <img 
            src="https://picsum.photos/id/431/1920/1080" 
            alt="Relaxing Spa Atmosphere" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
           />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-rose-500 uppercase tracking-[0.2em] mb-4 text-sm md:text-base font-semibold">Bem-estar & Saúde</p>
          <h1 className="text-5xl md:text-7xl font-serif text-rose-900 mb-6 leading-tight">
            Renove suas energias,<br/>
            <span className="italic font-light">restaure seu equilíbrio.</span>
          </h1>
          <p className="text-stone-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Especialista em Drenagem Linfática Manual e cuidados pós-operatórios.
            Um tratamento exclusivo pensado para a sua saúde e autoestima.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noreferrer"
              className="bg-rose-400 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wider hover:bg-rose-500 transition-all shadow-lg hover:shadow-rose-200/50 flex items-center justify-center gap-2"
            >
              <Icons.Calendar className="w-4 h-4" />
              AGENDAR SESSÃO
            </a>
            <button 
              onClick={() => scrollTo('services')}
              className="bg-white text-rose-900 border border-rose-100 px-8 py-4 rounded-full text-sm font-semibold tracking-wider hover:bg-rose-50 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              SAIBA MAIS
              <Icons.ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-rose-900 mb-4">Tratamentos Exclusivos</h2>
            <div className="w-16 h-0.5 bg-rose-300 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div key={index} className="group p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:border-rose-200 hover:shadow-xl transition-all duration-300 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                  {index === 0 && <Icons.Droplets className="w-8 h-8" />}
                  {index === 1 && <Icons.Activity className="w-8 h-8" />}
                  {index === 2 && <Icons.Heart className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-serif text-stone-800 mb-3">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section with Image */}
      <section id="benefits" className="py-24 px-6 bg-rose-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-rose-300 rounded-2xl"></div>
            <img 
              src="https://picsum.photos/id/65/800/1000" 
              alt="Mulher relaxada recebendo massagem" 
              className="rounded-2xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-rose-900 mb-8">
              Por que escolher a<br/>Drenagem Linfática?
            </h2>
            <div className="space-y-4">
              {BENEFITS.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="min-w-6 h-6 rounded-full bg-rose-200 flex items-center justify-center mt-1">
                    <Icons.Check className="w-3 h-3 text-rose-600" />
                  </div>
                  <p className="text-stone-700 text-lg">{benefit}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-white rounded-xl border border-rose-100 shadow-sm">
              <p className="text-rose-500 font-medium italic">
                "A drenagem não é apenas estética, é saúde. Ela ajuda seu corpo a funcionar melhor."
              </p>
              <p className="text-stone-500 text-sm mt-2">- Ana Paula Zacarias</p>
            </div>
          </div>
        </div>
      </section>

      {/* Care Guide Section */}
      <section id="care" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-rose-900 mb-4">Guia de Cuidados</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Para potencializar os resultados da sua sessão, siga estas recomendações simples.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-rose-50 to-white p-8 rounded-3xl border border-rose-100">
              <h3 className="text-xl font-serif text-rose-800 mb-6 flex items-center gap-2">
                <Icons.Info className="w-5 h-5" /> Antes da Sessão
              </h3>
              <ul className="space-y-4">
                {CARE_GUIDE.pre.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-stone-600">
                    <span className="text-rose-400 font-bold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-stone-50 to-white p-8 rounded-3xl border border-stone-100">
              <h3 className="text-xl font-serif text-stone-800 mb-6 flex items-center gap-2">
                <Icons.Sparkles className="w-5 h-5 text-rose-400" /> Pós Sessão
              </h3>
              <ul className="space-y-4">
                {CARE_GUIDE.post.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-stone-600">
                    <span className="text-rose-400 font-bold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 px-6 bg-rose-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Comece sua transformação hoje</h2>
          <p className="text-rose-200 text-lg mb-10">
            Agende sua avaliação com Ana Paula Zacarias e descubra os benefícios de um corpo livre de toxinas.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer" 
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-xl flex items-center gap-3 transform hover:scale-105"
            >
              <Icons.MessageCircle className="w-6 h-6" />
              Chamar no WhatsApp
            </a>
            
            <div className="flex flex-col md:flex-row gap-8 mt-8 text-rose-200 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <Icons.Phone className="w-4 h-4" />
                {PHONE_DISPLAY}
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Icons.MapPin className="w-4 h-4" />
                Curitiba - PR
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-500 py-12 px-6 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Ana Paula Zacarias. Todos os direitos reservados.</p>
        <p className="mt-2 opacity-50">Desenvolvido com tecnologia Google Gemini.</p>
      </footer>

      {/* Floating Elements */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-4">
        {/* Main WhatsApp Floater */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-green-500/30 hover:bg-green-600 transition-all transform hover:scale-110 flex items-center justify-center"
          aria-label="Contato WhatsApp"
        >
          <Icons.MessageCircle className="w-8 h-8" />
        </a>
      </div>

      <ChatWidget />

    </div>
  );
};

export default App;