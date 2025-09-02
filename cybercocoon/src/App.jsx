import React, { useState } from 'react';
import { Shield, Wifi, Lock, Camera, Home, Globe2, Mail, FileText, BookOpen, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CyberCocoon() {
  const [lang, setLang] = useState('en');

  const content = {
    en: {
      title: 'CyberCocoon',
      subtitle: 'Smarter. Safer. Connected.',
      contact: 'Contact: cocooncyber@gmail.com',
      nav: ['Home', 'Services', 'Blog', 'Legal', 'Contact'],
      services: [
        { icon: Wifi, text: 'Home Internet Service Provider Protection' },
        { icon: Home, text: 'Wireless Home Configuration' },
        { icon: Lock, text: 'Network Security' },
        { icon: Camera, text: 'Camera Security Surveillance Setup & Monitoring' },
        { icon: Shield, text: 'Safe Home Without Intrusions' },
      ],
    },
    fr: {
      title: 'CyberCocoon',
      subtitle: 'Plus intelligent. Plus sûr. Connecté.',
      contact: 'Contact : cocooncyber@gmail.com',
      nav: ['Accueil', 'Services', 'Blog', 'Légal', 'Contact'],
      services: [
        { icon: Wifi, text: "Protection du fournisseur d'accès Internet à domicile" },
        { icon: Home, text: 'Configuration sans fil à domicile' },
        { icon: Lock, text: 'Sécurité réseau' },
        { icon: Camera, text: 'Installation et surveillance de caméras de sécurité' },
        { icon: Shield, text: 'Maison sécurisée sans intrusions' },
      ],
    },
    es: {
      title: 'CyberCocoon',
      subtitle: 'Más inteligente. Más seguro. Conectado.',
      contact: 'Contacto: cocooncyber@gmail.com',
      nav: ['Inicio', 'Servicios', 'Blog', 'Legal', 'Contacto'],
      services: [
        { icon: Wifi, text: 'Protección del proveedor de Internet en el hogar' },
        { icon: Home, text: 'Configuración inalámbrica en el hogar' },
        { icon: Lock, text: 'Seguridad de red' },
        { icon: Camera, text: 'Instalación y monitoreo de cámaras de seguridad' },
        { icon: Shield, text: 'Hogar seguro sin intrusiones' },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col items-center">
      {/* Navigation Bar */}
      <nav className="w-full max-w-6xl flex justify-between items-center p-6 border-b border-cyan-600">
        <div className="flex items-center gap-3">
          <Shield className="w-10 h-10 text-cyan-400" />
          <h1 className="text-2xl font-bold">{content[lang].title}</h1>
        </div>
        <ul className="hidden md:flex gap-6 text-cyan-300">
          {content[lang].nav.map((item, idx) => (
            <li key={idx} className="hover:text-cyan-100 cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Globe2 className="w-5 h-5" />
          <select
            className="bg-gray-900 border border-cyan-500 rounded-lg px-2 py-1 text-cyan-300"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
          </select>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="flex flex-col items-center text-center py-16 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold mb-4 text-cyan-300"
        >
          {content[lang].subtitle}
        </motion.h2>
        <p className="text-gray-400 max-w-2xl">
          {lang === 'en' && 'Comprehensive home digital protection for modern living.'}
          {lang === 'fr' && 'Protection numérique complète pour une maison moderne.'}
          {lang === 'es' && 'Protección digital integral para un hogar moderno.'}
        </p>
      </section>

      {/* Services */}
      <section id="services" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full px-6">
        {content[lang].services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-900 rounded-2xl shadow-lg p-6 border border-cyan-600 hover:scale-105 transform transition"
          >
            <service.icon className="w-10 h-10 mb-4 text-cyan-400" />
            <h3 className="text-lg font-semibold text-cyan-200">{service.text}</h3>
          </motion.div>
        ))}
      </section>

      {/* Blog */}
      <section id="blog" className="max-w-4xl w-full px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-cyan-300 mb-4">
          {lang === 'en' ? 'Blog' : lang === 'fr' ? 'Blog' : 'Blog'}
        </h2>
        <p className="text-gray-400">Coming soon: cybersecurity tips, updates, and news.</p>
      </section>

      {/* Legal */}
      <section id="legal" className="max-w-4xl w-full px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-cyan-300 mb-4">
          {lang === 'en' ? 'Legal' : lang === 'fr' ? 'Légal' : 'Legal'}
        </h2>
        <ul className="text-gray-400 space-y-2">
          <li className="flex items-center justify-center gap-2"><FileText className="w-5 h-5" /> Privacy Policy</li>
          <li className="flex items-center justify-center gap-2"><BookOpen className="w-5 h-5" /> Terms of Service</li>
          <li className="flex items-center justify-center gap-2"><Scale className="w-5 h-5" /> Cookies Policy</li>
        </ul>
      </section>

      {/* Contact */}
      <footer id="contact" className="mt-16 py-6 border-t border-cyan-600 w-full text-center">
        <p className="flex items-center justify-center gap-2 text-cyan-300">
          <Mail className="w-5 h-5" /> {content[lang].contact}
        </p>
      </footer>
    </div>
  );
}
