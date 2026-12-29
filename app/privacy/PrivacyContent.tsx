'use client';

import { useState } from 'react';
import { Globe, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import CookieSettingsButton from '../components/CookieSettingsButton';

const privacyContent = {
  es: {
    title: 'Política de Privacidad y Cookies',
    updated: 'Última actualización: 29 de diciembre de 2026',
    intro: 'En Marabunta Labs, me tomo tu privacidad en serio. Esta página describe qué datos trata esta web, para qué y durante cuánto tiempo.',
    sections: [
      {
        heading: '1. Responsable',
        paragraphs: [
          'Marabunta Labs es un proyecto personal. Contacto: rodolerio@gmail.com.'
        ]
      },
      {
        heading: '2. Qué datos se tratan',
        paragraphs: [
          'Newsletter. Si te suscribes con el formulario de la página principal, tu correo electrónico se envía desde el servidor de esta web a Kit (anteriormente ConvertKit), el proveedor de email marketing que gestiona la lista y envía los correos. Solo se trata el correo que escribes. No vendo, alquilo ni comparto tu email con otros terceros.',
          'Analítica sin cookies. Esta web usa Vercel Web Analytics, que mide las visitas de forma agregada sin cookies ni identificadores personales.',
          'Analítica con tu consentimiento. Si pulsas «Aceptar» en el aviso de cookies, uso Google Analytics 4 para medir de forma agregada cómo se usa la web: páginas visitadas, duración de la visita, tipo de dispositivo y navegador, y ubicación aproximada (país y ciudad). Google Analytics 4 no registra ni almacena direcciones IP. Instala las cookies _ga y _ga_<ID> (hasta 2 años). No uso estos datos para publicidad ni para elaborar perfiles personales. Sin tu aceptación no se carga nada de Google.',
          'Uso y errores (solo con tu consentimiento). Con el mismo «Aceptar» usamos PostHog (región de la UE) para saber qué partes de la web se usan y detectar errores: páginas visitadas, acciones concretas, dispositivo y navegador, ubicación aproximada e informes de errores. No grabamos sesiones ni capturamos lo que escribes, y no guardamos tu dirección IP. Guarda un identificador en una cookie y en el almacenamiento local de tu navegador.',
          'Tu elección sobre las cookies se guarda en el almacenamiento local de tu navegador (clave ga-consent). El idioma que eliges con el botón ES/EN no se guarda.'
        ],
        cookieButton: true
      },
      {
        heading: '3. Base legal',
        paragraphs: [
          'Tu consentimiento (art. 6.1.a RGPD) para la suscripción a la newsletter, y tu consentimiento (art. 6.1.a RGPD y art. 22.2 LSSI) para la analítica con Google Analytics y PostHog. Puedes retirarlo en cualquier momento: la newsletter, con el enlace «Unsubscribe» de cualquier correo; las cookies, con el botón «Gestionar cookies» o borrando las cookies del navegador. Rechazar las cookies no limita el uso de la web. Vercel Web Analytics no usa cookies ni datos personales.'
        ]
      },
      {
        heading: '4. Destinatarios y transferencias',
        paragraphs: [
          'Kit presta el servicio de email marketing y almacena tu correo en sus servidores. Vercel aloja la web y presta Vercel Web Analytics. Google Ireland Limited presta Google Analytics (solo con tu consentimiento) y puede transferir datos a Google LLC (EE. UU.) bajo el Marco de Privacidad de Datos UE-EE. UU. PostHog Inc. presta el servicio de PostHog y aloja esos datos en la UE. Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo.'
        ]
      },
      {
        heading: '5. Conservación',
        paragraphs: [
          'Tu correo se conserva en Kit hasta que te des de baja. Los datos de Google Analytics se conservan hasta 14 meses. Los de PostHog, hasta 1 año.'
        ]
      },
      {
        heading: '6. Tus derechos',
        paragraphs: [
          'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a rodolerio@gmail.com. Si consideras que tus datos no se han tratado correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).'
        ]
      },
      {
        heading: '7. Cambios',
        paragraphs: [
          'Si esta política cambia, se actualizará en esta página con una nueva fecha.'
        ]
      }
    ],
    back: 'Volver al laboratorio',
    manageCookies: 'Gestionar cookies'
  },
  en: {
    title: 'Privacy and Cookie Policy',
    updated: 'Last updated: 29 December 2026',
    intro: 'At Marabunta Labs, I take your privacy seriously. This page describes what data this site processes, why, and for how long.',
    sections: [
      {
        heading: '1. Controller',
        paragraphs: [
          'Marabunta Labs is a personal project. Contact: rodolerio@gmail.com.'
        ]
      },
      {
        heading: '2. What data is processed',
        paragraphs: [
          'Newsletter. If you subscribe with the form on the home page, your email address is sent from this site\u2019s server to Kit (formerly ConvertKit), the email marketing provider that manages the list and sends the emails. Only the email address you type is processed. I do not sell, rent, or share your email with any other third party.',
          'Cookie-free analytics. This site uses Vercel Web Analytics, which counts visits in aggregate without cookies or personal identifiers.',
          'Analytics with your consent. If you click "Accept" in the cookie notice, I use Google Analytics 4 to measure, in aggregate, how the site is used: pages visited, visit duration, device and browser type, and approximate location (country and city). Google Analytics 4 does not log or store IP addresses. It sets the _ga and _ga_<ID> cookies (up to 2 years). I do not use this data for advertising or to build personal profiles. Nothing from Google is loaded until you accept.',
          'Usage and errors (only with your consent). With the same “Accept”, we use PostHog (EU region) to learn which parts of the site are used and to detect errors: pages visited, specific actions, device and browser, approximate location and error reports. We do not record sessions or capture what you type, and we do not store your IP address. It keeps an identifier in a cookie and in your browser\u2019s local storage.',
          'Your cookie choice is stored in your browser\u2019s local storage (key ga-consent). The language you pick with the ES/EN button is not stored.'
        ],
        cookieButton: true
      },
      {
        heading: '3. Legal basis',
        paragraphs: [
          'Your consent (GDPR art. 6.1(a)) for the newsletter subscription, and your consent (GDPR art. 6.1(a) and Spanish LSSI art. 22.2) for Google Analytics and PostHog. You can withdraw it at any time: the newsletter, with the "Unsubscribe" link in any email; cookies, with the "Manage cookies" button or by clearing your browser cookies. Rejecting cookies does not limit your use of the site. Vercel Web Analytics uses no cookies or personal data.'
        ]
      },
      {
        heading: '4. Recipients and transfers',
        paragraphs: [
          'Kit provides the email marketing service and stores your email on its servers. Vercel hosts the site and provides Vercel Web Analytics. Google Ireland Limited provides Google Analytics (only with your consent) and may transfer data to Google LLC (USA) under the EU-US Data Privacy Framework. PostHog Inc. provides PostHog and hosts that data in the EU. Some of these providers may process data outside the European Economic Area.'
        ]
      },
      {
        heading: '5. Retention',
        paragraphs: [
          'Your email is kept in Kit until you unsubscribe. Google Analytics data is kept for up to 14 months. PostHog data is kept for up to 1 year.'
        ]
      },
      {
        heading: '6. Your rights',
        paragraphs: [
          'You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to rodolerio@gmail.com. If you believe your data has not been handled properly, you can complain to the Spanish Data Protection Agency (www.aepd.es).'
        ]
      },
      {
        heading: '7. Changes',
        paragraphs: [
          'If this policy changes, this page will be updated with a new date.'
        ]
      }
    ],
    back: 'Back to the Lab',
    manageCookies: 'Manage cookies'
  }
};

export default function PrivacyContent() {
  const [lang, setLang] = useState<'es' | 'en'>('en'); // Por defecto inglés
  const t = privacyContent[lang];

  const toggleLang = () => setLang(prev => prev === 'es' ? 'en' : 'es');

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500 selection:text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">
        
        {/* HEADER: Botón Volver y Toggle Idioma */}
        <div className="flex justify-between items-center mb-12">
            <Link href="/" className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-bold">
                <ArrowLeft size={16} /> {t.back}
            </Link>

            <button 
                onClick={toggleLang}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 hover:border-indigo-500 text-sm font-mono transition-all text-slate-400 hover:text-white"
            >
                <Globe size={14} />
                {lang.toUpperCase()}
            </button>
        </div>

        {/* CONTENIDO */}
        <h1 className="text-3xl md:text-4xl font-black text-white mb-8 tracking-tight">{t.title}</h1>
        
        <p className="text-sm font-mono text-slate-500 mb-4">{t.updated}</p>
        <p className="text-lg text-slate-400 leading-relaxed mb-10 border-b border-slate-800 pb-8">
            {t.intro}
        </p>
        
        <div className="space-y-10">
            {t.sections.map((section, idx) => (
                <div key={idx}>
                    <h2 className="text-xl font-bold text-white mb-3">{section.heading}</h2>
                    <div className="space-y-3">
                      {section.paragraphs.map((text) => (
                        <p key={text} className="leading-relaxed text-slate-400">{text}</p>
                      ))}
                    </div>
                    {section.cookieButton && (
                      <CookieSettingsButton className="mt-4 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-indigo-500 text-sm font-mono text-slate-300 hover:text-white transition-all">
                        {t.manageCookies}
                      </CookieSettingsButton>
                    )}
                </div>
            ))}
        </div>

      </div>
    </main>
  );
}