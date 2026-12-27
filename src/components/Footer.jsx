import React from 'react';
import { Phone, Mail } from 'lucide-react';

export default function Footer({ lang, t }) {
  const isEn = lang === 'en';

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-10 text-slate-600 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 items-start">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="" className="h-8 w-auto object-contain" />
              <span className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                REVIT<span className="text-cyan-500">TOOLS</span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {t('heroSubtitle')}
            </p>
          </div>

          {/* Contact Details Col */}
          <div className="space-y-3 md:text-right">
            <h2 className="font-bold text-slate-900 dark:text-white text-sm tracking-wide">{isEn ? 'Contact Us' : 'יצירת קשר'}</h2>
            <div className="flex flex-col space-y-2.5">
              
              {/* Phone / WhatsApp */}
              <a
                href="https://wa.me/972528698705"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition group"
              >
                <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-xs font-bold">{isEn ? 'Phone / WhatsApp:' : 'טלפון / WhatsApp:'} <span dir="ltr">052-8698705</span></span>
                <span className="sr-only">{t('opensNewWindow')}</span>
              </a>

              {/* Email */}
              <a
                href="mailto:rbell.t@gmail.com"
                className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition group"
              >
                <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-xs font-bold">{isEn ? 'Email:' : 'אימייל:'} rbell.t@gmail.com</span>
              </a>

            </div>
          </div>

        </div>

        {/* Footer Bottom Line */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600 dark:text-slate-400">
          <div>
            {t('rightsReserved', { year: new Date().getFullYear() })}
          </div>
          <a
            href="#accessibility"
            className="font-bold underline underline-offset-2 text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition"
          >
            {t('accessibilityStatement')}
          </a>
        </div>

      </div>
    </footer>
  );
}
