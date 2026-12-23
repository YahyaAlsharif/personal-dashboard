import { SiteHeader } from './components/SiteHeader';
import { withViewTransition } from './components/withViewTransition';
import type { Language } from './context/language';
import { LanguageProvider } from './context/LanguageContext';
import { useLanguage } from './context/useLanguage';
import { localizedContent } from './data/content';
import { SelfTest } from './demos/SelfTest';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { CvSection } from './sections/CvSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { IntroSection } from './sections/IntroSection';
import { PostsSection } from './sections/PostsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SiteFooter } from './sections/SiteFooter';

function Dashboard() {
  const { language, setLanguage } = useLanguage();
  const content = localizedContent[language];

  const changeLanguage = (nextLanguage: Language) => {
    if (nextLanguage !== language) {
      withViewTransition(() => setLanguage(nextLanguage));
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-page)] text-[var(--color-body)]">
      <a href="#main" className="skip-link">
        {content.header.skipToContent}
      </a>

      <SiteHeader header={content.header} language={language} onLanguageChange={changeLanguage} />

      <main id="main" tabIndex={-1}>
        <IntroSection />
        <ExperienceSection />
        <ProjectsSection />
        {/* A new language starts it afresh, so no damage outlives the page it was done to. */}
        <SelfTest key={language} />
        <EducationSection />
        <AboutSection />
        <CvSection />
        <PostsSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}

export default function App({ language }: { language: Language }) {
  return (
    <LanguageProvider initialLanguage={language}>
      <Dashboard />
    </LanguageProvider>
  );
}
