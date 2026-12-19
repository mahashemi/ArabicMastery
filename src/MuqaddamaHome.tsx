import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react'
import { LanguageSwitcher, tr, useUiLanguage } from './i18n'

export default function MuqaddamaHome() {
  const { language } = useUiLanguage()
  const t = (english: string, urdu: string) => tr(language, english, urdu)
  return (
    <div className="app-shell muqaddama-home">
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark" lang="ar">عَرَبِيَّة</span>
          <span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t('Muqaddama · Everyday Arabic', 'مقدمہ · روزمرہ عربی')}</small></span>
        </a>
        <div className="topbar-right"><LanguageSwitcher /><a className="back-link" href="#/">{t('← Learning path', '← سیکھنے کا راستہ')}</a></div>
      </header>
      <main className="language-page muqaddama-home-page">
        <div className="eyebrow">{t('MUQADDAMA · EVERYDAY ARABIC', 'مقدمہ · روزمرہ عربی')}</div>
        <h1>{t('Learn the Arabic around you.', 'اپنے اردگرد کی عربی سیکھیں۔')}</h1>
        <p className="language-page-lead" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
          {t('Explore familiar places, learn useful words, and practise speaking through pictures. Start with one small scene at a time.', 'مانوس جگہوں کو دیکھیں، مفید الفاظ سیکھیں اور تصویروں کے ذریعے گفتگو کی مشق کریں۔ ایک وقت میں ایک منظر سے آغاز کریں۔')}
        </p>
        <section className="muqaddama-entry-grid" aria-label={t('Muqaddama learning activities', 'مقدمہ کی تعلیمی سرگرمیاں')}>
          <a className="muqaddama-entry-card muqaddama-entry-scenes" href="#/muqaddama/scenes">
            <span className="muqaddama-entry-icon" aria-hidden="true">🏡</span>
            <span className="section-kicker">{t('15 EVERYDAY SETTINGS', 'روزمرہ کے ۱۵ مناظر')}</span>
            <strong>{t('Explore 15 everyday settings', 'روزمرہ کے ۱۵ مناظر دیکھیں')}</strong>
            <span className="muqaddama-entry-description">{t('Classroom · home · masjid · market · nature and more', 'کلاس روم · گھر · مسجد · بازار · فطرت اور بہت کچھ')}</span>
            <span className="muqaddama-entry-action">{t('Explore daily words', 'روزمرہ کے الفاظ سیکھیں')} <ArrowRight size={16} /></span>
          </a>
          <a className="muqaddama-entry-card muqaddama-entry-chat" href="#/muqaddama/chat">
            <span className="muqaddama-entry-icon"><MessageCircle size={29} /></span>
            <span className="section-kicker">{t('SPEAK THROUGH PICTURES', 'تصویروں کے ذریعے گفتگو')}</span>
            <strong>{t('Play Picture Chat', 'تصویری گفتگو کھیلیں')}</strong>
            <span className="muqaddama-entry-description">{t('Look at a picture, listen to a question, and choose the Arabic word that fits.', 'تصویر دیکھیں، سوال سنیں اور مناسب عربی لفظ منتخب کریں۔')}</span>
            <span className="muqaddama-entry-action">{t('Start picture chat', 'تصویری گفتگو شروع کریں')} <ArrowRight size={16} /></span>
          </a>
        </section>
        <p className="muqaddama-home-note" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
          {t('Muqaddama builds everyday vocabulary and speaking confidence. Arabic reading foundations are taught in Noorani Qaida.', 'مقدمہ روزمرہ الفاظ اور گفتگو کا اعتماد پیدا کرتا ہے۔ عربی پڑھنے کی بنیاد نورانی قاعدہ میں سکھائی جاتی ہے۔')}
        </p>
      </main>
    </div>
  )
}
