import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import ScrollEffects from './components/ScrollEffects.jsx'
import AboutSection from './sections/AboutSection.jsx'
import AchievementsSection from './sections/AchievementsSection.jsx'
import CertificationSection from './sections/CertificationSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import EducationSection from './sections/EducationSection.jsx'
import ExperienceSection from './sections/ExperienceSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'
import TechnologyIcon from './components/TechnologyIcon.jsx'

const backdropLogos = [
  { name: 'JavaScript', top: '12%', left: '5%', size: '4.5rem', rotation: '-12deg' },
  { name: 'C++', top: '24%', right: '7%', size: '4rem', rotation: '10deg' },
  { name: 'HTML', top: '43%', left: '8%', size: '4.5rem', rotation: '-8deg' },
  { name: 'Python', top: '67%', left: '34%', size: '4rem', rotation: '12deg' },
  { name: 'React', top: '73%', right: '16%', size: '5rem', rotation: '-9deg' },
  { name: 'CSS', top: '87%', left: '12%', size: '4rem', rotation: '8deg' },
  { name: 'Node.js', top: '49%', right: '71%', size: '3.75rem', rotation: '-8deg' },
  { name: 'MongoDB', top: '90%', right: '65%', size: '3.75rem', rotation: '10deg' },
  { name: 'Git', top: '18%', left: '68%', size: '3.5rem', rotation: '-10deg' },
]

function TechnologyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {backdropLogos.map(({ name, size, rotation, ...position }) => (
        <span
          className="absolute opacity-[0.075]"
          key={name}
          style={{
            ...position,
            height: size,
            transform: `rotate(${rotation})`,
            width: size,
          }}
        >
          <TechnologyIcon className="size-full" name={name} />
        </span>
      ))}
    </div>
  )
}

function App() {
  return (
    <div className="relative isolate min-h-screen">
      <TechnologyBackdrop />
      <div className="relative z-10">
        <ScrollEffects />
        <SiteHeader />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <CertificationSection />
          <ExperienceSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}

export default App
