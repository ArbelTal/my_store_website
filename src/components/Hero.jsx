import React from 'react';
import { Sparkles, Code, Cpu, Layers, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Hero({ lang, t, onExploreClick, onRequestCustomClick }) {
  const isRtl = lang === 'he';

  return (
    <section className="relative overflow-hidden w-full max-w-full pt-8 pb-16 md:pt-20 md:pb-28 border-b border-slate-200 dark:border-cyan-500/10 transition-colors">
      
      {/* Background Blueprint Logo Watermark */}
      {/* Phone and tablet: smaller, fainter and centered behind the title. Wide screens (xl): full size at the side. */}
      <div aria-hidden="true" className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-1/2 -translate-x-1/2 xl:left-0' : 'right-1/2 translate-x-1/2 xl:right-0'} xl:translate-x-0 opacity-[0.08] dark:opacity-[0.12] xl:opacity-15 xl:dark:opacity-20 pointer-events-none select-none max-w-xl z-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]`}>
        <img src="/watermark.png" alt="" className="w-[280px] sm:w-[400px] xl:w-[580px] max-w-[85vw] xl:max-w-full h-auto filter drop-shadow-[0_0_30px_rgba(0,163,255,0.5)] blur-[1px]" />
      </div>

      {/* Hero Glow Effects */}
      <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`max-w-4xl ${isRtl ? 'text-right' : 'text-left'}`}>
          
          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight sm:leading-none mb-4 sm:mb-6 break-words">
            {t('heroTitleLine1')} <br />
            <span className="bg-gradient-to-l from-cyan-700 via-sky-700 to-blue-700 dark:from-cyan-400 dark:via-sky-300 dark:to-blue-500 bg-clip-text text-transparent">
              {t('heroTitleLine2')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-6 sm:mb-8 max-w-2xl">
            {t('heroSubtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
            <button
              type="button"
              onClick={onExploreClick}
              className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition transform hover:-translate-y-0.5 group w-full sm:w-auto"
            >
              <span>{t('exploreCatalog')}</span>
              {isRtl ? (
                <ArrowLeft aria-hidden="true" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight aria-hidden="true" className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>

            <button
              type="button"
              onClick={onRequestCustomClick}
              className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-cyan-500/30 hover:border-cyan-500 text-cyan-700 dark:text-cyan-300 font-bold text-sm sm:text-base hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm w-full sm:w-auto"
            >
              <Code aria-hidden="true" className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />
              <span>{t('requestCustom')}</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
