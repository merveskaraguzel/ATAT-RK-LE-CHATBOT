'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Flag, Map as MapIcon, Award, Mic2 } from 'lucide-react';
import Chat from '@/components/Chat';

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Texture & Color */}
      <div className="fixed inset-0 paper-texture opacity-30 -z-10" />
      <div className="fixed inset-0 bg-paper/50 -z-10" />

      {!showChat ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full text-center space-y-8"
        >
          {/* Badge */}
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-olive/10 border border-olive/20 text-olive text-xs font-bold uppercase tracking-widest"
          >
            <Flag size={14} /> Tarih Dersi Özel Modülü
          </motion.div>

          {/* Hero Content */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-7xl font-serif font-black text-ink leading-tight">
              Atatürk ile <br />
              <span className="text-olive italic font-light italic">Bir Tarih Yolculuğu</span>
            </h1>
            <p className="text-lg md:text-xl text-ink/70 max-w-2xl mx-auto font-serif italic">
              &quot;Efendiler, yarın Cumhuriyet&apos;i ilan edeceğiz.&quot; diyerek yola çıkan bir liderin rehberliğinde, Kurtuluş Savaşı&apos;nın tozlu sayfalarını bizzat ondan dinlemeye hazır mısın?
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <FeatureCard 
              icon={<BookOpen className="text-olive" />}
              title="Birinci Ağızdan Tarih"
              description="Samsun'dan Cumhuriyet'e uzanan yolu bizzat Atatürk'ün ağzından dinleyin."
            />
            <FeatureCard 
              icon={<MapIcon className="text-olive" />}
              title="Kronolojik Anlatım"
              description="Milli mücadelenin tüm önemli duraklarını sırasıyla keşfedin."
            />
            <FeatureCard 
              icon={<Award className="text-olive" />}
              title="İnteraktif Soru-Cevap"
              description="Sorular sorun ve her yanıtın sonunda sizi bekleyen tarihi bilmeceleri çözün."
            />
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowChat(true)}
            className="px-10 py-5 bg-olive text-white rounded-2xl font-bold text-xl shadow-lg shadow-olive/30 hover:bg-olive/90 transition-all flex items-center gap-3 mx-auto mt-12 group"
          >
            <Mic2 size={24} className="group-hover:animate-pulse" />
            Röportaja Başla
          </motion.button>

          {/* Quote */}
          <div className="pt-16 border-t border-olive/10">
            <p className="text-ink/40 font-serif italic text-sm">
              &quot;Tarih yazmak, tarih yapmak kadar mühimdir; yazan yapana sadık kalmazsa değişmeyen hakikat, insanlığı şaşırtacak bir mahiyet alır.&quot;
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full flex flex-col items-center"
        >
          <div className="w-full max-w-2xl flex items-center justify-between mb-2">
            <button 
              onClick={() => setShowChat(false)}
              className="text-xs font-bold uppercase tracking-widest text-ink/50 hover:text-olive transition-colors flex items-center gap-1"
            >
              ← Giriş Sayfasına Dön
            </button>
            <span className="text-xs font-serif italic text-ink/40">Canlı Bağlantı: 19 Mayıs 1919 - 29 Ekim 1923</span>
          </div>
          <Chat />
        </motion.div>
      )}

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-64 h-64 bg-olive/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 -z-20" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-sepia/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 -z-20" />
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 bg-white/40 backdrop-blur-md rounded-2xl border border-olive/10 hover:border-olive/30 transition-all group">
      <div className="w-12 h-12 rounded-xl bg-olive/10 flex items-center justify-center mb-4 group-hover:bg-olive group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink/60">{description}</p>
    </div>
  );
}
