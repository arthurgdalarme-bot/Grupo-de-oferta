/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Fish, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Tag, 
  TrendingDown, 
  MessageCircle, 
  Star, 
  ArrowRight,
  ShoppingBag,
  Bell,
  CheckCircle2,
  Users
} from 'lucide-react';

// Common Animations
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [onlineCount, setOnlineCount] = useState(128);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-deep-dark selection:bg-neon-green selection:text-black">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-tr from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <Fish className="text-white" size={20} />
            </div>
            <span className="font-display font-bold text-lg md:text-xl tracking-tight">
              PROMO DO <span className="text-neon-green">PESCADOR</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#benefits" className="hover:text-white transition-colors">Benefícios</a>
            <a href="#deals" className="hover:text-white transition-colors">Ofertas</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Como Funciona</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
              </span>
              <span className="text-white/80">O MAIOR GRUPO DE PESCA DO BRASIL</span>
            </motion.div>

            <motion.h1 variants={fadeIn} className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Os melhores <span className="text-neon-green text-glow-green italic">achadinhos</span> de pesca em um só lugar 🎣
            </motion.h1>

            <motion.p variants={fadeIn} className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0">
              Entre para o grupo VIP onde pescadores recebem promoções reais, cupons e ofertas absurdas todos os dias.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="https://chat.whatsapp.com/JUzFOElRnjX3wxsm9SmnH5"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-neon-green text-black px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 glow-green hover:translate-y-[-2px] transition-all"
              >
                ENTRAR NO GRUPO VIP <ChevronRight size={20} />
              </a>
            </motion.div>

            <motion.div variants={fadeIn} className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" className="w-8 h-8 rounded-full border-2 border-deep-dark" />
                ))}
              </div>
              <div className="text-sm font-medium">
                <span className="text-neon-green">+{onlineCount}</span> membros online agora
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative lg:ml-auto"
          >
            {/* Phone Mockup Representation */}
            <div className="relative w-full max-w-[320px] mx-auto aspect-[9/19] bg-zinc-900 rounded-[3rem] border-8 border-zinc-800 shadow-2xl overflow-hidden">
              <div className="absolute top-0 w-full h-8 bg-zinc-800 flex justify-center py-2">
                <div className="w-20 h-2 bg-black rounded-full" />
              </div>
              <div className="p-4 pt-10 h-full flex flex-col gap-3 overflow-y-auto scrollbar-hide">
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10 animate-pulse">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg shrink-0" />
                  <div className="space-y-1 w-full">
                    <div className="h-2 w-2/3 bg-white/20 rounded" />
                    <div className="h-2 w-full bg-white/10 rounded" />
                  </div>
                </div>
                {[1,2,3,4].map(i => (
                  <div key={i} className="bg-[#25D366]/10 border border-[#25D366]/20 p-3 rounded-2xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] bg-[#25D366] text-black px-1.5 py-0.5 rounded font-bold">OFERTA DO DIA</span>
                      <span className="text-[8px] text-white/40">10:45</span>
                    </div>
                    <div className="text-xs font-bold text-white mb-1 leading-tight">Vara de Pesca Carbono X60 ⚡️</div>
                    <div className="text-[10px] text-white/60 mb-2">De R$499 por apenas R$189!</div>
                    <div className="w-full h-20 bg-white/5 rounded-lg mb-2 flex items-center justify-center">
                      <Fish className="text-white/10" size={32} />
                    </div>
                    <div className="text-[10px] bg-[#25D366] text-black py-1.5 text-center rounded-lg font-bold">VER OFERTA</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-8 bg-orange-500 p-4 rounded-2xl shadow-xl z-10"
            >
              <TrendingDown className="text-white" size={24} />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -left-12 bg-neon-green p-4 rounded-2xl shadow-xl z-10"
            >
              <Bell className="text-black" size={24} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-4 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">Porque ser um Pescador <span className="text-neon-green">VIP</span>?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">O único lugar que filtra o que realmente vale a pena para o seu equipamento.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap />, title: "Promoções Diárias", desc: "Novas ofertas selecionadas a dedo todos os dias no seu celular." },
              { icon: <ShieldCheck />, title: "Cupons Exclusivos", desc: "Códigos de desconto que você não encontra em nenhum outro lugar." },
              { icon: <TrendingDown />, title: "Descontos Reais", desc: "Equipamentos de alta performance com até 70% de desconto real." },
              { icon: <ShoppingBag />, title: "Achadinhos", desc: "Receba as promoções antes de viralizarem e os estoques acabarem." },
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-neon-green/30 transition-all group"
              >
                <div className="w-12 h-12 bg-neon-green/10 rounded-2xl flex items-center justify-center text-neon-green mb-6 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals Preview Section */}
      <section id="deals" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">Você está <span className="text-orange-500">perdendo</span> isso:</h2>
              <p className="text-gray-400">Ofertas reais que já passaram pelo grupo VIP recentemente.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Vara de Pesca Carbono", oldPrice: "299", newPrice: "159", tag: "60% OFF" },
              { title: "Carretilha Profissional", oldPrice: "580", newPrice: "227", tag: "LIQUIDAÇÃO" },
              { title: "Kit Pesca Completo", oldPrice: "450", newPrice: "199", tag: "OFERTA" },
              { title: "Iscas Artificiais (10 unid)", oldPrice: "120", newPrice: "48", tag: "RAIO" },
            ].map((deal, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:translate-y-[-5px] transition-all"
              >
                <div className="aspect-square bg-white/5 p-8 relative flex items-center justify-center overflow-hidden">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded italic">{deal.tag}</span>
                  </div>
                  <Fish className="text-white/5 w-24 h-24 group-hover:scale-125 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                </div>
                <div className="p-6">
                  <h4 className="font-bold mb-2 truncate">{deal.title}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 line-through text-sm font-medium">R$ {deal.oldPrice}</span>
                    <span className="text-neon-green text-2xl font-black">R$ {deal.newPrice}</span>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-zinc-950/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 italic">O Pescador que economiza <span className="text-neon-green">pesca mais</span></h2>
            <p className="text-gray-400">Junte-se a milhares de pescadores que pararam de pagar caro.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Ricardo Silva", text: "Economizei mais de R$300 em equipamentos só esse mês. O grupo é excelente!", avatar: "1" },
              { name: "André Luiz", text: "Finalmente um grupo com promoções de verdade. Já comprei 3 varas novas.", avatar: "2" },
              { name: "João Pedro", text: "Os achadinhos da Shopee e AliExpress são os melhores. Tudo chega certinho.", avatar: "3" },
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-zinc-900 rounded-3xl border border-white/5 relative"
              >
                <div className="flex gap-1 text-orange-500 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-8">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.avatar}`} alt={t.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-bold text-sm text-white">{t.name}</div>
                    <div className="text-neon-green text-[10px] font-bold">MEMBRO VIP</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">Como funciona?</h2>
            <p className="text-gray-400">É mais simples do que fisgar um peixe no barranco.</p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 hidden lg:block" />
            
            <div className="grid lg:grid-cols-3 gap-12 relative z-10">
              {[
                { title: "Entre no Grupo", desc: "Clique no botão e entre no nosso canal VIP do WhatsApp totalmente grátis.", icon: <Users /> },
                { title: "Receba Promoções", desc: "Fique de olho nas notificações. Mandamos apenas ofertas reais e testadas.", icon: <Bell /> },
                { title: "Economize", desc: "Compre antes que o estoque acabe e aproveite seu novo equipamento.", icon: <CheckCircle2 /> },
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="text-center group"
                >
                  <div className="w-20 h-20 bg-zinc-900 rounded-3xl border border-white/10 flex items-center justify-center text-neon-green mx-auto mb-6 group-hover:scale-110 group-hover:border-neon-green transition-all">
                    {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{i + 1}. {step.title}</h3>
                  <p className="text-gray-400 max-w-xs mx-auto">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.1),transparent)]" />
            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 relative z-10">
              Pronto para <span className="text-neon-green">pescar</span> as melhores ofertas?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-xl mx-auto relative z-10">
              Entre agora e receba as próximas promoções antes de todo mundo. Centenas de pescadores já estão lá.
            </p>
            <a 
              href="https://chat.whatsapp.com/JUzFOElRnjX3wxsm9SmnH5"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 bg-neon-green text-black px-12 py-6 rounded-2xl font-black text-xl md:text-2xl glow-green hover:scale-105 transition-all group flex items-center justify-center gap-3 mx-auto shadow-[0_0_50px_rgba(57,255,20,0.3)]"
            >
              QUERO ENTRAR NO GRUPO VIP
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </a>
            <div className="mt-8 text-white/40 text-sm font-medium relative z-10 uppercase tracking-widest">
              Acesso 100% gratuito • Somente convidados
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-white/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center">
              <Fish size={16} />
            </div>
            <span className="font-display font-bold text-white">PROMO DO PESCADOR</span>
          </div>
          <div className="text-xs">
            © 2026 Promo do Pescador. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Suporte</a>
          </div>
        </div>
      </footer>


    </div>
  );
}
