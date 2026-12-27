import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Details only the site owner can give. Each line shows on the page once it is filled in.
// - coordinatorName: the name of the person who handles accessibility requests
// - lastReviewedHe / lastReviewedEn: the date the site's accessibility was last checked
//   and this statement was last updated (for example '27.12.2026' / 'December 27, 2026')
const STATEMENT_DETAILS = {
  coordinatorName: 'ארבל טל',
  coordinatorNameEn: 'Arbel Tal',
  lastReviewedHe: '27.12.2026',
  lastReviewedEn: 'December 27, 2026',
};

// Contact details, the same ones shown in the site footer
const CONTACT = {
  phoneDisplay: '052-8698705',
  whatsappUrl: 'https://wa.me/972528698705',
  email: 'rbell.t@gmail.com',
};

const CONTENT = {
  he: {
    title: 'הצהרת נגישות',
    intro:
      'אנו רואים חשיבות רבה במתן שירות שוויוני לכלל הלקוחות, ופועלים כדי שהאתר יהיה נגיש גם לאנשים עם מוגבלות, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ"ח-1998, ולתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013.',
    levelTitle: 'רמת הנגישות באתר',
    level:
      'פעלנו להנגיש את האתר בהתאם לתקן הישראלי ת"י 5568, המבוסס על הנחיות הנגישות לתוכן אינטרנט WCAG 2.0 של ארגון W3C, ברמה AA.',
    doneTitle: 'מה הונגש באתר',
    done: [
      'אפשר לנווט בכל האתר באמצעות המקלדת (Tab, Shift+Tab, Enter ו-Esc), והרכיב שנמצא בפוקוס מסומן במסגרת בולטת.',
      'בראש כל עמוד יש קישור "דלג לתוכן הראשי".',
      'לכל הכפתורים ולכל שדות הטפסים יש תוויות טקסט, כך שתוכנות קורא מסך מקריאות אותם.',
      'חלון סל הקניות וחלון פרטי המוצר נסגרים במקש Esc, והפוקוס נשאר בתוכם כל עוד הם פתוחים.',
      'הניגודיות בין הטקסט לרקע מספקת, גם במצב בהיר וגם במצב כהה.',
      'שפת העמוד וכיוון הקריאה מוגדרים: עברית מימין לשמאל ואנגלית משמאל לימין.',
      'האתר מותאם לתצוגה בטלפון, בטאבלט ובמחשב.',
      'כשבמערכת ההפעלה מוגדרת הפחתת תנועה, האנימציות באתר מבוטלות.',
    ],
    contactTitle: 'פנייה בנושא נגישות',
    contactIntro:
      'אם נתקלתם בבעיית נגישות באתר, או שיש לכם הצעה לשיפור, נשמח שתפנו אלינו:',
    coordinatorLabel: 'רכז/ת הנגישות:',
    phoneLabel: 'טלפון / WhatsApp:',
    emailLabel: 'אימייל:',
    contactTips:
      'כדי שנוכל לטפל בפנייה, נשמח שתציינו באיזה עמוד או רכיב נתקלתם בבעיה, מה הבעיה, ואם אפשר, באיזה דפדפן ובאיזו טכנולוגיה מסייעת השתמשתם.',
    updatedLabel: 'ההצהרה עודכנה לאחרונה:',
    opensNewWindow: '(נפתח בחלון חדש)',
  },
  en: {
    title: 'Accessibility statement',
    intro:
      'We believe in giving every customer equal service, and we work to make this site accessible to people with disabilities, in line with the Israeli Equal Rights for Persons with Disabilities Law, 1998, and its accessibility regulations for services, 2013.',
    levelTitle: 'Accessibility level',
    level:
      'We have worked to make this site accessible according to Israeli Standard IS 5568, which is based on the W3C Web Content Accessibility Guidelines (WCAG) 2.0, level AA.',
    doneTitle: 'What we have done',
    done: [
      'The whole site can be used with the keyboard (Tab, Shift+Tab, Enter and Esc), and the focused element has a clear outline.',
      'Every page starts with a "Skip to main content" link.',
      'All buttons and form fields have text labels that screen readers announce.',
      'The cart and product details windows close with Esc, and focus stays inside them while they are open.',
      'Text has sufficient contrast with its background in both light and dark mode.',
      'The page language and reading direction are set: Hebrew right to left, English left to right.',
      'The site adapts to phones, tablets and computers.',
      'When your system asks for reduced motion, the site turns its animations off.',
    ],
    contactTitle: 'Contact us about accessibility',
    contactIntro:
      'If you run into an accessibility problem on the site, or have a suggestion, please contact us:',
    coordinatorLabel: 'Accessibility coordinator:',
    phoneLabel: 'Phone / WhatsApp:',
    emailLabel: 'Email:',
    contactTips:
      'To help us handle your request, please tell us which page or element caused the problem, what the problem was, and if possible which browser and assistive technology you used.',
    updatedLabel: 'This statement was last updated:',
    opensNewWindow: '(opens in a new window)',
  },
};

export default function AccessibilityStatement({ lang, t }) {
  const isEn = lang === 'en';
  const c = isEn ? CONTENT.en : CONTENT.he;
  const headingRef = useRef(null);

  const coordinatorName = isEn
    ? STATEMENT_DETAILS.coordinatorNameEn || STATEMENT_DETAILS.coordinatorName
    : STATEMENT_DETAILS.coordinatorName;
  const lastReviewed = isEn ? STATEMENT_DETAILS.lastReviewedEn : STATEMENT_DETAILS.lastReviewedHe;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${c.title} | Revit Tools`;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
    return () => {
      document.title = previousTitle;
    };
  }, [c.title]);

  const BackIcon = isEn ? ArrowLeft : ArrowRight;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-slate-800 dark:text-slate-200">
      <a
        href="#"
        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-400 hover:underline mb-6"
      >
        <BackIcon aria-hidden="true" className="h-4 w-4" />
        <span>{t('backToStore')}</span>
      </a>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 focus:outline-none"
      >
        {c.title}
      </h1>

      <p className="text-base leading-relaxed mb-8">{c.intro}</p>

      <section aria-labelledby="a11y-level" className="mb-8">
        <h2 id="a11y-level" className="text-xl font-bold text-slate-900 dark:text-white mb-3">{c.levelTitle}</h2>
        <p className="text-base leading-relaxed">{c.level}</p>
      </section>

      <section aria-labelledby="a11y-done" className="mb-8">
        <h2 id="a11y-done" className="text-xl font-bold text-slate-900 dark:text-white mb-3">{c.doneTitle}</h2>
        <ul className="list-disc ps-6 space-y-2 text-base leading-relaxed">
          {c.done.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a11y-contact" className="mb-8">
        <h2 id="a11y-contact" className="text-xl font-bold text-slate-900 dark:text-white mb-3">{c.contactTitle}</h2>
        <p className="text-base leading-relaxed mb-3">{c.contactIntro}</p>
        <ul className="space-y-2 text-base">
          {coordinatorName && (
            <li>
              <span className="font-bold">{c.coordinatorLabel}</span> {coordinatorName}
            </li>
          )}
          <li>
            <span className="font-bold">{c.phoneLabel}</span>{' '}
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-700 dark:text-cyan-400 underline underline-offset-2"
            >
              <span dir="ltr">{CONTACT.phoneDisplay}</span>
              <span className="sr-only"> {c.opensNewWindow}</span>
            </a>
          </li>
          <li>
            <span className="font-bold">{c.emailLabel}</span>{' '}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-cyan-700 dark:text-cyan-400 underline underline-offset-2"
            >
              {CONTACT.email}
            </a>
          </li>
        </ul>
        <p className="text-base leading-relaxed mt-4">{c.contactTips}</p>
      </section>

      {lastReviewed && (
        <p className="text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-4">
          {c.updatedLabel} {lastReviewed}
        </p>
      )}
    </article>
  );
}
