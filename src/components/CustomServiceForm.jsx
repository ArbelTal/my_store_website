import React, { useState } from 'react';
import { Wrench, Send, Code, Layers, FileSpreadsheet, Box, MessageSquare } from 'lucide-react';

export default function CustomServiceForm({ lang, t, settings }) {
  const [serviceType, setServiceType] = useState('pyrevit');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    revitVersion: '2025',
    details: '',
  });

  const isEn = lang === 'en';

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const serviceNames = {
      pyrevit: isEn ? 'Custom pyRevit / Python Automation Development' : 'פיתוח אוטומציה / סקריפט pyRevit מותאם אישית',
      template: isEn ? 'Electrical Modeling & Drafting in Revit' : 'מידול ושרטוט חשמל ב-Revit',
      families: isEn ? 'Parametric Family Library Development' : 'פיתוח ספרית משפחות פרמטריות (Families)',
      bim: isEn ? 'BIM Support & Revit Training' : 'ליווי BIM והדרכת Revit'
    };

    const message = `Hello! I would like a custom quote for: ${serviceNames[serviceType]}
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Revit Version: ${formData.revitVersion}
Project Details:
${formData.details}`;

    const encodedMessage = encodeURIComponent(message);
    const waNum = settings?.whatsappNumber ? settings.whatsappNumber.replace(/[^0-9]/g, '') : '';
    const whatsappUrl = waNum 
      ? `https://wa.me/${waNum}?text=${encodedMessage}` 
      : `https://wa.me/?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="custom-service" className="py-16 md:py-24 relative overflow-hidden border-t border-slate-200 dark:border-cyan-500/10 transition-colors">
      
      {/* Background Accent */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-bold mb-3 shadow-sm">
            <Wrench aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{isEn ? 'Custom Development' : 'התאמה אישית מלאה'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('customFormTitle')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-2xl mx-auto mt-3">
            {t('customFormSubtitle')}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-cyan-500/20 rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-2xl backdrop-blur-xl transition-colors">
          
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Select Service Type */}
            <div>
              <p id="service-type-label" className="block text-sm font-bold text-slate-800 dark:text-slate-300 mb-3">
                {t('serviceType')}
              </p>
              <div role="group" aria-labelledby="service-type-label" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                
                <button
                  type="button"
                  onClick={() => setServiceType('pyrevit')}
                  aria-pressed={serviceType === 'pyrevit'}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition-all ${
                    serviceType === 'pyrevit'
                      ? 'bg-cyan-500/15 border-cyan-500 dark:border-cyan-400 text-cyan-700 dark:text-cyan-300 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Code aria-hidden="true" className="h-7 w-7 text-cyan-700 dark:text-cyan-400 mb-2" />
                  <span className="text-xs font-bold">{isEn ? 'pyRevit Automation' : 'אוטומציית pyRevit'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType('template')}
                  aria-pressed={serviceType === 'template'}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition-all ${
                    serviceType === 'template'
                      ? 'bg-cyan-500/15 border-cyan-500 dark:border-cyan-400 text-cyan-700 dark:text-cyan-300 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <FileSpreadsheet aria-hidden="true" className="h-7 w-7 text-cyan-700 dark:text-cyan-400 mb-2" />
                  <span className="text-xs font-bold">{isEn ? 'Electrical Modeling' : 'מידול חשמל'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType('families')}
                  aria-pressed={serviceType === 'families'}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition-all ${
                    serviceType === 'families'
                      ? 'bg-cyan-500/15 border-cyan-500 dark:border-cyan-400 text-cyan-700 dark:text-cyan-300 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Box aria-hidden="true" className="h-7 w-7 text-cyan-700 dark:text-cyan-400 mb-2" />
                  <span className="text-xs font-bold">{isEn ? 'Revit Families' : 'משפחות Revit'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setServiceType('bim')}
                  aria-pressed={serviceType === 'bim'}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition-all ${
                    serviceType === 'bim'
                      ? 'bg-cyan-500/15 border-cyan-500 dark:border-cyan-400 text-cyan-700 dark:text-cyan-300 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Layers aria-hidden="true" className="h-7 w-7 text-cyan-700 dark:text-cyan-400 mb-2" />
                  <span className="text-xs font-bold">{isEn ? 'BIM Support' : 'ליווי BIM'}</span>
                </button>

              </div>
            </div>

            {/* Step 2: Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="custom-name" className="block text-xs font-bold text-slate-800 dark:text-slate-300 mb-1.5">{t('fullName')} <span aria-hidden="true">*</span><span className="sr-only">{t('requiredField')}</span></label>
                <input
                  id="custom-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={isEn ? "Full name" : "ישראל ישראלי"}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <div>
                <label htmlFor="custom-phone" className="block text-xs font-bold text-slate-800 dark:text-slate-300 mb-1.5">{t('phoneWhatsapp')} <span aria-hidden="true">*</span><span className="sr-only">{t('requiredField')}</span></label>
                <input
                  id="custom-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="050-0000000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <div>
                <label htmlFor="custom-email" className="block text-xs font-bold text-slate-800 dark:text-slate-300 mb-1.5">{t('emailAddress')}</label>
                <input
                  id="custom-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@office.co.il"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition"
                />
              </div>
            </div>

            {/* Step 3: Project Details */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="custom-details" className="block text-xs font-bold text-slate-800 dark:text-slate-300">{isEn ? 'Project Details & Specifications' : 'תאור הפרויקט / הדרישות'} <span aria-hidden="true">*</span><span className="sr-only">{t('requiredField')}</span></label>
                <div className="flex items-center gap-2">
                  <label htmlFor="custom-revit-version" className="text-xs text-slate-600 dark:text-slate-400">{t('revitVersionLabel')}:</label>
                  <select
                    id="custom-revit-version"
                    value={formData.revitVersion}
                    onChange={(e) => setFormData({ ...formData, revitVersion: e.target.value })}
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="2027">2027</option>
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                  </select>
                </div>
              </div>
              
              <textarea
                id="custom-details"
                required
                rows={4}
                placeholder={isEn ? "Describe the project, the manual task to automate, or the family you need..." : "תארו את הפרויקט, את הפעולה הידנית שתרצו לאטמט או את המשפחה שאתם צריכים..."}
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl p-3.5 text-sm focus:outline-none focus:border-cyan-500 transition"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {isEn ? 'Fields marked * are required. Your inquiry is sent directly via WhatsApp for a quick response.' : 'שדות המסומנים ב-* הם שדות חובה. הפנייה תשלח ישירות ל-WhatsApp לקבלת מענה מהיר.'}
              </span>
              
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/20 transition transform hover:-translate-y-0.5"
              >
                <MessageSquare aria-hidden="true" className="h-4 w-4" />
                <span>{t('submitRequestWhatsApp')}</span>
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}
