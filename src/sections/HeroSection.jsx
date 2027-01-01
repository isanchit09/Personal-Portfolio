import { useState } from 'react'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { portfolioData } from '../data/portfolio.js'

function HeroSection() {
  const [profileImageFailed, setProfileImageFailed] = useState(false)
  const showProfileImage = portfolioData.profilePhoto && !profileImageFailed

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line"
      id="home"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-28 -top-28 size-80 rounded-full border border-accent/10 sm:size-[30rem]" />
        <div className="absolute -right-10 top-10 size-56 rounded-full border border-accent/10 sm:size-96" />
        <div className="absolute bottom-12 right-[8%] h-px w-32 rotate-[-24deg] bg-accent/20 sm:w-48" />
        <div className="absolute bottom-24 right-[18%] h-px w-20 rotate-[24deg] bg-accent/20" />
        <svg
          className="absolute right-0 top-24 hidden h-64 w-64 text-accent/10 lg:block"
          fill="none"
          viewBox="0 0 260 260"
        >
          <path d="M130 18 225 73v114l-95 55-95-55V73l95-55Z" stroke="currentColor" strokeWidth="1" />
          <path d="m130 18 95 55-95 55-95-55 95-55Zm95 55v114l-95 55m95-55-95-55m-95 55 95-55m-95 55V73m95 55v114" stroke="currentColor" strokeWidth="1" />
          <circle cx="130" cy="128" r="4" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <Container className="grid min-h-[min(760px,calc(100svh-4.5rem))] items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:py-28">
        <ScrollReveal className="hero-intro relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-muted">
            <span className="size-1.5 rounded-full bg-accent-cool" />
            Personal portfolio
          </p>
          <p className="mb-2 text-lg text-muted sm:text-xl">Hello, I’m</p>
          <h1
            className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl"
            id="hero-title"
          >
            {portfolioData.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-xl font-medium text-foreground sm:text-2xl">
            {portfolioData.role}
          </p>
          {portfolioData.location && (
            <p className="mt-2 text-sm text-muted">
              {portfolioData.location}
            </p>
          )}
          <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {portfolioData.headline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#about">About me</Button>
            <Button href="#experience" variant="secondary">
              View experience
            </Button>
            {portfolioData.resumeUrl && (
              <Button
                aria-label="Download Sanchit Agarwal's resume PDF"
                className="group gap-2 shadow-lg shadow-accent/25 ring-1 ring-accent/30 hover:shadow-xl hover:shadow-accent/35 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                download
                href={portfolioData.resumeUrl}
                variant="primary"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
                </svg>
                Download resume
              </Button>
            )}
          </div>
          <SocialLinks
            className="mt-7 flex flex-wrap gap-4"
            links={portfolioData.socialLinks}
          />
        </ScrollReveal>

        <ScrollReveal className="mx-auto w-full max-w-sm" delay={120}>
          <div className="relative flex aspect-square items-center justify-center">
            <img
              alt=""
              aria-hidden="true"
              className="absolute inset-[2%] z-0 size-[96%] object-contain opacity-80"
              src="/coding-background.svg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[3%] top-[34%] z-[1] w-[21%] rounded-lg border border-accent/30 bg-secondary/95 p-1 opacity-90 shadow-lg"
            >
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#F2A7D8]">import</span> React
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#FFD166]">const</span> app = () =&gt; {'{'}
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#70B7FF]">return</span> &lt;Portfolio /&gt;
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">{'}'}</p>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[3%] top-[34%] z-[1] w-[21%] rounded-lg border border-accent/30 bg-secondary/95 p-1 opacity-90 shadow-lg"
            >
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#F2A7D8]">function</span> build() {'{'}
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#FFD166]">npm</span> run dev
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">
                <span className="text-[#70B7FF]">return</span> project;
              </p>
              <p className="font-mono text-[7px] leading-4 text-muted">{'}'}</p>
            </div>
            <div className="hero-float absolute inset-[8%] rounded-full border border-line/70" />
            <div className="absolute inset-[18%] rounded-full border border-line" />
            <div className="absolute inset-[27%] rounded-full bg-subtle/70" />
            <span className="absolute left-[9%] top-[17%] z-10 inline-flex items-center gap-2 rounded-lg border border-[#E34F26]/50 bg-surface px-3 py-2 text-xs font-extrabold tracking-wide text-foreground shadow-md">
              <img alt="" aria-hidden="true" className="size-4" src="/icons/html5.svg" />
              HTML
            </span>
            <span className="absolute right-[8%] top-[19%] z-10 inline-flex items-center gap-2 rounded-lg border border-[#663399]/50 bg-surface px-3 py-2 text-xs font-extrabold tracking-wide text-foreground shadow-md">
              <img alt="" aria-hidden="true" className="size-4" src="/icons/css.svg" />
              CSS
            </span>
            <span className="absolute left-0 top-1/2 z-10 inline-flex -translate-y-1/2 items-center gap-2 rounded-lg border border-[#F7DF1E]/60 bg-surface px-3 py-2 text-xs font-extrabold tracking-wide text-foreground shadow-md">
              <img alt="" aria-hidden="true" className="size-4" src="/icons/javascript.svg" />
              JS
            </span>
            <span className="absolute right-0 top-1/2 z-10 inline-flex -translate-y-1/2 items-center gap-2 rounded-lg border border-[#00599C]/50 bg-surface px-3 py-2 text-xs font-extrabold tracking-wide text-foreground shadow-md">
              <img alt="" aria-hidden="true" className="size-4" src="/icons/cplusplus.svg" />
              C++
            </span>
            <span className="absolute bottom-[16%] left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#3776AB]/50 bg-surface px-3 py-2 text-xs font-extrabold tracking-wide text-foreground shadow-md">
              <img alt="" aria-hidden="true" className="size-4" src="/icons/python.svg" />
              Python
            </span>
            <div className="relative size-36 overflow-hidden rounded-full border border-line bg-surface shadow-md sm:size-44">
              {showProfileImage ? (
                <img
                  alt="Illustration of a developer working at a laptop"
                  className="size-full object-cover"
                  onError={() => setProfileImageFailed(true)}
                  src={portfolioData.profilePhoto}
                />
              ) : (
                <div
                  aria-label="Profile photo placeholder"
                  className="flex size-full items-center justify-center text-4xl font-semibold tracking-tight sm:text-5xl"
                  role="img"
                >
                  <span className="text-accent">
                    SA
                  </span>
                </div>
              )}
            </div>
            {!showProfileImage && (
              <span className="absolute bottom-[15%] rounded-full border border-line bg-background/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                {portfolioData.profilePhoto
                  ? 'Profile photo could not load'
                  : 'Profile photo not provided'}
              </span>
            )}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default HeroSection
