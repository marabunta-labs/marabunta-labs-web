'use client';

import { useState, useTransition } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Mail, Bug, Globe, ArrowDown, CheckCircle, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { FaXTwitter, FaGithub } from "react-icons/fa6";
import Link from 'next/link';
import { subscribeToKit } from './actions/subscribe';
import MainFooter from './components/MainFooter';
import { projectsNewestFirst, type Project } from './projects/data';

// --- CONFIGURACIÓN DE DATOS ---
const content = {
  es: {
    brand: {
      title: 'Marabunta Labs',
      tagline: 'Caos, código y construcción constante',
      description: 'Marabunta es un ejército de hormigas migratorias que no construye nidos permanentes, sino que avanza arrasando con todo. Este es mi laboratorio de experimentación personal: un avance imparable para lanzar productos sin mirar atrás.',
    },
    challenge: {
      badge: 'Laboratorio personal',
      titlePrefix: 'Ideas que',
      titleSuffix: 'cobran vida',
      subtitle: 'Experimentos, herramientas, aplicaciones y juegos creados en Marabunta Labs.',
      placeholder: 'Tu mejor email...',
      button: 'Recibir novedades',
      disclaimer: 'Únete a la marabunta y recibe novedades de los proyectos.',
    },
    common: {
      statusLaunched: 'Lanzado',
      viewProject: 'Ver Proyecto',
      projectsTitle: 'Nuevos proyectos',
      projectsSubtitle: 'Los más recientes primero.',
      challengeBadge: 'Reto completado · 2026',
      challengeTitle: '12 proyectos.',
      challengeHighlight: '12 meses.',
      challengeDescription: 'Un año construyendo en público, una idea cada mes.',
      challengeMonth: 'Reto 2026',
      projectsLink: 'Proyectos',
      manageCookies: 'Gestionar cookies',
      footerKofi: 'Café',
      footerKofiTooltip: 'Invítame a un Ko-fi',
      footerCopyright: 'Marabunta Labs 2026 ©',
      footerBuildWith: 'Construido con',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Qué es Marabunta Labs?',
          a: 'Es mi laboratorio personal de experimentación. El nombre viene de la marabunta, una legión de hormigas que no construye nidos permanentes y avanza sin parar. Lo uso para lanzar productos en público, sin mirar atrás.',
        },
        {
          q: '¿Qué fue el reto de 12 proyectos en 12 meses?',
          a: 'En 2026 construí y lancé un proyecto tecnológico por mes. El reto terminó con el panel de control en diciembre; sigo creando proyectos fuera de ese compromiso mensual.',
        },
        {
          q: '¿Qué tipo de proyectos hay?',
          a: 'Extensiones de VS Code, una herramienta de línea de comandos en Python, aplicaciones web, juegos y un bot de Telegram. Cada proyecto tiene su propia página con qué hace y dónde usarlo.',
        },
        {
          q: '¿El código es abierto?',
          a: 'Muchos proyectos publican su código en GitHub, normalmente con licencia MIT. El panel de control de diciembre es privado.',
        },
        {
          q: '¿Cómo puedo seguir los proyectos?',
          a: 'Deja tu email en el formulario de arriba para recibir novedades por newsletter, o sígueme en X y GitHub. Puedes darte de baja desde cualquier correo.',
        },
        {
          q: '¿Qué datos recoge esta web?',
          a: 'Tu email, solo si te suscribes. La analítica de Vercel no usa cookies y Google Analytics solo se activa si lo aceptas. Los detalles están en la política de privacidad.',
        },
      ],
    },
  },
  en: {
    brand: {
      title: 'Marabunta Labs',
      tagline: 'Chaos, code, and constant construction',
      description: 'Marabunta refers to a legion of army ants that do not build permanent nests but march constantly, devouring everything. This lab is my unstoppable march to launch personal projects without looking back.',
    },
    challenge: {
      badge: 'Personal experimentation lab',
      titlePrefix: 'Ideas brought',
      titleSuffix: 'to life',
      subtitle: 'Experiments, tools, apps and games created at Marabunta Labs.',
      placeholder: 'Your best email...',
      button: 'Get updates',
      disclaimer: 'Join the marabunta for updates on the projects.',
    },
    common: {
      statusLaunched: 'Launched',
      viewProject: 'View Project',
      projectsTitle: 'New projects',
      projectsSubtitle: 'Newest first.',
      challengeBadge: 'Challenge completed · 2026',
      challengeTitle: '12 projects.',
      challengeHighlight: '12 months.',
      challengeDescription: 'A year of building in public, one idea each month.',
      challengeMonth: '2026 challenge',
      projectsLink: 'Projects',
      manageCookies: 'Manage cookies',
      footerKofi: 'Coffee',
      footerKofiTooltip: 'Buy me a Ko-fi',
      footerCopyright: 'Marabunta Labs 2026 ©',
      footerBuildWith: 'Built with',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'What is Marabunta Labs?',
          a: 'It is my personal experimentation lab. The name comes from the marabunta, a legion of army ants that builds no permanent nests and keeps marching. I use it to launch products in public, without looking back.',
        },
        {
          q: 'What was the 12 Projects in 12 Months challenge?',
          a: 'In 2026 I built and launched one tech project each month. The challenge ended with the control panel in December; I still create projects without that monthly commitment.',
        },
        {
          q: 'What kind of projects are there?',
          a: 'VS Code extensions, a Python command-line tool, web apps, games and a Telegram bot. Every project has its own page explaining what it does and where to use it.',
        },
        {
          q: 'Is the code open source?',
          a: 'Many projects publish their code on GitHub, usually under the MIT license. The December control panel is private.',
        },
        {
          q: 'How can I follow the projects?',
          a: 'Leave your email in the form above to get updates by newsletter, or follow along on X and GitHub. You can unsubscribe from any email.',
        },
        {
          q: 'What data does this site collect?',
          a: 'Your email, only if you subscribe. Vercel Web Analytics uses no cookies, and Google Analytics only runs if you accept it. Details are in the privacy policy.',
        },
      ],
    },
  }
};

const newProjects = projectsNewestFirst.filter((project) => project.month === undefined);
const challengeProjects = projectsNewestFirst.filter((project) => project.month !== undefined);

const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};


export default function Home() {
    const socialLinks = [
      {
        href: 'https://x.com/marabunta_labs',
        label: 'X (Twitter)',
        icon: <FaXTwitter size={20} />,
      },
      {
        href: 'https://github.com/marabunta-labs',
        label: 'GitHub',
        icon: <FaGithub size={20} />,
      },
    ];
  const [lang, setLang] = useState<'es' | 'en'>('en'); 
  const t = content[lang];

  const toggleLang = () => setLang(prev => prev === 'es' ? 'en' : 'es');

  const [isPending, startTransition] = useTransition();
    const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const form = e.currentTarget;
        
        startTransition(async () => {
            const result = await subscribeToKit(formData);
            
            if (result.success) {
                setFormStatus({ type: 'success', message: result.message });
                form.reset();
            } else {
                setFormStatus({ type: 'error', message: result.message });
            }
            
            setTimeout(() => setFormStatus({ type: null, message: '' }), 5000);
        });
    };

  const renderCard = (project: Project, monthLabel?: string) => (
    <motion.div 
        key={project.slug} 
        variants={fadeInUp}
        className="relative group"
    >
    <Link
      href={`/projects/${project.slug}`}
      className="h-full border rounded-xl p-6 transition-all duration-300 flex flex-col justify-between bg-slate-950 border-slate-800 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10 group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
        {monthLabel ? (
          <span className="text-xs font-mono text-slate-500 uppercase tracking-wider bg-slate-900 border border-slate-800 px-2 py-1 rounded">
              {t.common.challengeMonth} · {monthLabel}
          </span>
        ) : <span />}
        <div className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded border border-emerald-500/20 flex items-center gap-1">
        <CheckCircle size={12} /> {t.common.statusLaunched}
        </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
        {project.name}
        </h3>
        <p className="text-slate-400 text-sm mb-6 min-h-[40px]">
        {project.card[lang]}
        </p>
    </div>

    <span className="inline-flex items-center text-sm font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
      {t.common.viewProject} <ArrowRight size={14} className="ml-1" />
    </span>
    </Link>
    </motion.div>
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto z-50 relative">
        <div className="flex gap-4">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="text-slate-500 hover:text-white transition-colors"
            >
              {item.icon}
            </a>
          ))}
        </div>
        <button 
          onClick={toggleLang}
          aria-label={`Switch language to ${lang === 'en' ? 'Spanish' : 'English'}`}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 hover:border-indigo-500 text-sm font-mono transition-all active:scale-95"
        >
          <Globe size={14} />
          {lang.toUpperCase()}
        </button>
      </nav>

      {/* --- SECCIÓN 1: BRAND HERO --- */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative max-w-4xl mx-auto px-6 pt-10 pb-20 text-center z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="p-5 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 shadow-[0_0_40px_-10px_rgba(99,102,241,0.3)]">
            <Bug size={48} className="text-indigo-400" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{t.brand.title}</h1>
        <p className="text-indigo-400 font-mono text-sm md:text-base mb-6 tracking-wide uppercase opacity-90">{t.brand.tagline}</p>
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">{t.brand.description}</p>
        
        <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="mt-12 flex justify-center opacity-30"
        >
            <ArrowDown size={24} />
        </motion.div>
      </motion.section>

      {/* --- ELEMENTOS VISUALES DE TRANSICIÓN (Línea brillante) --- */}
      <div className="relative w-full z-20">
         <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-slate-900 pointer-events-none" />
         <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_30px_2px_rgba(99,102,241,0.5)] origin-center" 
         />
      </div>

      {/* --- SECCIÓN 2: CHALLENGE 2026 (CON ANIMACIÓN) --- */}
      <section className="relative bg-slate-900 pb-20 pt-20 overflow-hidden">
        <motion.div 
             initial={{ opacity: 0, scale: 1.1 }}
             whileInView={{ opacity: 0.05, scale: 1 }}
             transition={{ duration: 2 }}
             viewport={{ once: true }}
             className="absolute inset-0" 
             style={{ backgroundImage: 'radial-gradient(#a5b4fc 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </motion.div>

        {/* Contenedor Animado del Contenido */}
        <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-150px" }} // Se activa un poco antes de llegar
            className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        >
            <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-indigo-900/40 text-indigo-300 text-sm font-bold mb-8 border border-indigo-500/30 backdrop-blur-md shadow-lg shadow-indigo-500/10">
                    <Bug size={18} />
                    <span className="text-lg font-bold">{t.challenge.badge}</span>
                </span>
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
              {t.challenge.titlePrefix}{" "}
              <span className="text-indigo-400 md:text-transparent md:bg-clip-text md:bg-gradient-to-r md:from-indigo-400 md:to-cyan-400 inline-block">
                {t.challenge.titleSuffix}
              </span>
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.challenge.subtitle}
            </motion.p>
            
            {/* Newsletter Box con efecto pop-up */}
            <motion.div 
                variants={fadeInUp}
                className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 max-w-lg mx-auto backdrop-blur-sm shadow-2xl relative"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-indigo-500/0 rounded-2xl animate-pulse-slow pointer-events-none"></div>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto mb-4 relative z-10">
                    <input 
                        name="email"
                        type="email" 
                        required
                        placeholder={t.challenge.placeholder} 
                        className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 w-full transition-all text-white placeholder:text-slate-600 disabled:opacity-50"
                        disabled={isPending}
                    />
                    <button 
                        type="submit"
                        disabled={isPending}
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        {isPending ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <>
                                <Mail size={18} /> {t.challenge.button}
                            </>
                        )}
                    </button>
                </form>

                {/* MENSAJES DE FEEDBACK (Error o Éxito) */}
                <div className="h-6 relative z-10" aria-live="polite"> 
                    {formStatus.type === 'success' && (
                        <p className="text-emerald-400 text-sm font-medium flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                            <CheckCircle size={14} /> {formStatus.message}
                        </p>
                    )}
                    {formStatus.type === 'error' && (
                        <p className="text-red-400 text-sm font-medium flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                            <AlertCircle size={14} /> {formStatus.message}
                        </p>
                    )}
                    {!formStatus.type && (
                        <p className="text-xs text-slate-500 font-medium">{t.challenge.disclaimer}</p>
                    )}
                </div>
            </motion.div>
        </motion.div>
      </section>

      <section className="bg-slate-900 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-2">{t.common.projectsTitle}</h2>
          <p className="text-slate-400 mb-8">{t.common.projectsSubtitle}</p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {newProjects.map((project) => renderCard(project))}
          </motion.div>

          <section aria-labelledby="challenge-title" className="relative overflow-hidden rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-indigo-950 via-slate-950 to-cyan-950 p-6 md:p-12 shadow-xl shadow-indigo-950/30">
            <div aria-hidden="true" className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-bold text-indigo-200">
                <Sparkles size={16} /> {t.common.challengeBadge}
              </span>
              <h2 id="challenge-title" className="mt-5 text-4xl md:text-6xl font-black tracking-tight text-white">
                {t.common.challengeTitle}{' '}
                <span className="text-indigo-300">{t.common.challengeHighlight}</span>
              </h2>
              <p className="mt-4 text-lg text-slate-300">{t.common.challengeDescription}</p>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
              >
                {challengeProjects.map((project) =>
                  renderCard(project, project.month === undefined ? undefined : t.common.months[project.month])
                )}
              </motion.div>
            </div>
          </section>
        </div>
      </section>

      {/* --- SECCIÓN 4: FAQ --- */}
      <section className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-6">{t.faq.title}</h2>
            <div className="divide-y divide-slate-800 border-y border-slate-800">
            {t.faq.items.map((item) => (
                <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-white [&::-webkit-details-marker]:hidden">
                      <h3>{item.q}</h3>
                      <span aria-hidden="true" className="text-slate-500 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-slate-400 leading-relaxed">{item.a}</p>
                </details>
            ))}
            </div>
        </div>
      </section>
      
      <MainFooter
        labels={{
          buildWith: t.common.footerBuildWith,
          kofi: t.common.footerKofi,
          kofiTooltip: t.common.footerKofiTooltip,
          copyright: t.common.footerCopyright,
          projects: t.common.projectsLink,
          privacy: t.common.privacy,
          terms: t.common.terms,
          manageCookies: t.common.manageCookies,
          contact: t.common.contact,
        }}
      />
    </main>
  );
}