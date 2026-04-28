import { useTheme } from './hooks/useTheme'
import HeroSection from './components/HeroSection'
import ThemeToggle from './components/ThemeToggle'
import Navbar from './components/Navbar'
import ProjectSection from './components/ProjectSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'

function App() {
  const { isDark, toggle } = useTheme()

  return (
    <>
      <Navbar />
      <ThemeToggle isDark={isDark} onToggle={toggle} />
      <HeroSection isDark={isDark} />
      <ProjectSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}

export default App
