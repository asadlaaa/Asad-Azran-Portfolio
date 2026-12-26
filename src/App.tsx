import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import InkArtwork from './components/InkArtwork';
import LiquidBackdrop from './components/LiquidBackdrop';
import PlatformLink from './components/PlatformLink';
import { publicAsset } from './publicAsset';
import useSectionNavigation from './useSectionNavigation';
import { podcastEmbeds, projects, uaCategories, type Project } from './content';

const asset = (name: string) => publicAsset('images/' + name + '.webp');
const sectionIds = ['cover', 'about', 'selected-work', 'social-stories', 'luxury-week', 'under-armour', 'tabi-talks', 'contact'];

function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={'star ' + className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="M72 6 66 36 98 25 71 56 73 82 52 67 7 95 35 59 6 47 44 40Z" />
    </svg>
  );
}

function SectionLabel({ children, number }: { children: ReactNode; number: string }) {
  return <div className="section-label"><span>{children}</span><span className="section-number">/{number}</span></div>;
}

function Contribution({ project }: { project: Project }) {
  return (
    <div className="inline-contribution">
      <ul>{project.contribution.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

function App() {
  useSectionNavigation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('cover');
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') return;
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    }), { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) sectionObserver.observe(element);
    });

    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!copyStatus) return;
    const timeout = window.setTimeout(() => setCopyStatus(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeMenu);
    return () => window.removeEventListener('keydown', closeMenu);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('asadmaula@gmail.com');
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Email: asadmaula@gmail.com');
    }
  };

  const workIsActive = ['selected-work', 'social-stories', 'luxury-week', 'under-armour', 'tabi-talks'].includes(activeSection);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a href="#cover" className="wordmark" aria-label="As’ad Maula Azran, home">
          As’<Star />
        </a>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} id="main-navigation" aria-label="Main navigation">
          <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => setMenuOpen(false)}>About</a>
          <a href="#selected-work" className={workIsActive ? 'active' : ''} onClick={() => setMenuOpen(false)}>Selected work <span>(04)</span></a>
          <a href="#contact" className={activeSection === 'contact' ? 'active nav-contact' : 'nav-contact'} onClick={() => setMenuOpen(false)}>Let’s talk <span className="nav-dot" aria-hidden="true" /></a>
        </nav>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'}<span aria-hidden="true">{menuOpen ? '×' : '+'}</span>
        </button>
      </header>

      <main id="main-content">
        <section className="hero section-pad" id="cover" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span className="eyebrow">CREATIVE MARKETING · SOCIAL MEDIA · FASHION & CULTURE</span>
          </div>
          <div className="hero-copy">
            <h1 id="hero-title">As’ad Maula<br /><em>Azran.</em><Star className="title-star" /></h1>
            <div className="hero-intro">
              <p>Culture and lifestyle marketer with hands-on experience in social content, campaigns, and fashion media.</p>
            </div>
            <a className="pill-button solid" href="#selected-work">View my work</a>
          </div>
          <div className="hero-art">
            <div className="hero-art-paper" />
            <div className="hero-metal" aria-hidden="true" />
            <img className="hero-portrait" src={asset('portrait')} alt="As’ad Maula Azran in a halftone portrait" fetchPriority="high" width="620" height="1800" />
          </div>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-title">
          <SectionLabel number="02">ABOUT ME</SectionLabel>
          <h2 id="about-title" className="sr-only">About As’ad</h2>
          <div className="about-layout">
            <div className="about-portrait">
              <div className="about-photo">
                <InkArtwork />
                <img src={asset('portrait')} alt="A halftone full-length portrait of As’ad" loading="lazy" />
                <span className="about-photo-word" aria-hidden="true">curious<br /><em>by nature.</em></span>
              </div>
              <div className="about-photo-caption"><span>AS’AD MAULA AZRAN</span><span>KUALA LUMPUR, MALAYSIA</span></div>
            </div>
            <div className="about-copy">
              <p className="about-lead">I’m As’ad, a marketing and communications enthusiast drawn to the places where fashion, lifestyle, and digital culture meet.</p>
              <p>Through ZALORA, Under Armour, and Tabi Talks, I’ve explored how creative ideas can connect brands with people through content, culture, and community.</p>
              <p>I’m interested in the whole story: the idea that starts a conversation, the content that brings it to life, and the audience that makes it matter.</p>
              <div className="capabilities">
                <span className="eyebrow">WHAT I BRING TO THE TABLE</span>
                <ul>
                  <li>Social-first storytelling</li>
                  <li>Campaign development & execution</li>
                  <li>Fashion & lifestyle content</li>
                  <li>On-camera talent & interviewing</li>
                  <li>Community & brand engagement</li>
                </ul>
              </div>
              <a href={publicAsset('asad-maula-azran-portfolio.pdf')} className="text-link" download>Download the portfolio <span className="pdf-label" aria-hidden="true">PDF</span></a>
            </div>
          </div>
        </section>

        <div className="brand-strip" aria-label="Selected experience">
          <span>EXPERIENCE</span>
          <img className="brand-zalora" src={publicAsset('images/brand-zalora.svg')} alt="ZALORA" width="150" height="21" loading="lazy" /><Star />
          <img className="brand-ua" src={publicAsset('images/brand-under-armour.svg')} alt="Under Armour" width="76" height="45" loading="lazy" /><Star />
          <span className="brand-tabi">Tabi Talks</span>
        </div>

        <section className="archive section-pad" id="selected-work" aria-labelledby="archive-title">
          <LiquidBackdrop />
          <SectionLabel number="03">SELECTED WORK</SectionLabel>
          <div className="section-heading archive-heading">
            <h2 id="archive-title">Selected projects.</h2>
            <p>From my experience with ZALORA, Under Armour and Tabi Talks.</p>
          </div>
          <div className="archive-grid">
            <a className="archive-card archive-lrt" href="#social-stories">
              <div className="archive-image">
                <img src={asset('lrt-editorial')} alt="A character from ZALORA’s If LRT Was a Person series at SS15 station" loading="lazy" />
                <span className="card-index">Z / SOCIAL</span>
              </div>
              <div className="card-caption"><h3>If LRT Was a Person</h3><span>ZALORA · SOCIAL CONTENT</span></div>
            </a>
            <a className="archive-card archive-luxury" href="#luxury-week">
              <div className="archive-image">
                <img src={asset('luxury-editorial')} alt="The ZALORA Luxury Week campaign" loading="lazy" />
                <span className="card-index">Z / FASHION</span>
                <span className="luxury-card-word">Luxury<br /><em>Week.</em></span>
              </div>
              <div className="card-caption"><h3>ZALORA Luxury Week</h3><span>ZALORA · CAMPAIGN</span></div>
            </a>
            <a className="archive-card archive-ua" href="#under-armour">
              <div className="archive-image">
                <img src={asset('ua-combine-group')} alt="The Under Armour NEXT Combine campaign" loading="lazy" />
                <span className="card-index">UA / MARKETING</span>
              </div>
              <div className="card-caption"><h3>Under Armour Malaysia</h3><span>CAMPAIGNS, EVENTS & RETAIL</span></div>
            </a>
            <a className="archive-card archive-tabi" href="#tabi-talks">
              <div className="archive-image">
                <img className="tabi-cover" src={publicAsset('images/tabi-cover.jpg')} alt="" width="600" height="600" loading="lazy" />
                <span className="card-index">TT / PODCAST</span>
              </div>
              <div className="card-caption"><h3>Tabi Talks</h3><span>PODCAST & SOCIAL CONTENT</span></div>
            </a>
          </div>
        </section>

        <section className="social-section section-pad" id="social-stories" aria-labelledby="social-title">
          <SectionLabel number="04">SOCIAL CONTENT / ZALORA</SectionLabel>
          <div className="social-layout">
            <div className="social-copy">
              <h2 id="social-title">Content rooted<br /><em>in our culture.</em></h2>
              <p>{projects.lrt.intro}</p>
              <span className="role-line">MY ROLE / {projects.lrt.role}</span>
              <Contribution project={projects.lrt} />
            </div>
            <div className="social-visual">
              <a href={projects.lrt.links[0].href} className="phone-frame phone-one" target="_blank" rel="noreferrer" aria-label="Watch If LRT Was a Person, part one on TikTok">
                <img src={asset('lrt-part-one')} alt="ZALORA LRT series part one" loading="lazy" />
                <span className="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 4v16l13-8Z" /></svg></span><span className="video-label">WATCH PART 1</span>
              </a>
              <a href={projects.lrt.links[1].href} className="phone-frame phone-two" target="_blank" rel="noreferrer" aria-label="Watch If LRT Was a Person, part two on TikTok">
                <img src={asset('lrt-part-two')} alt="ZALORA LRT series part two" loading="lazy" />
                <span className="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 4v16l13-8Z" /></svg></span><span className="video-label">WATCH PART 2</span>
              </a>
              <Star className="social-star" />
            </div>
          </div>
          <div className="project-metrics">
            <div className="metric-main"><strong>145K<span>+</span></strong><span>VIEWS</span></div>
            <div><strong>4.5K+</strong><span>LIKES</span></div>
            <div><strong>400</strong><span>SHARES</span></div>
            <div><strong>50</strong><span>COMMENTS</span></div>
          </div>
        </section>

        <section className="luxury-section section-pad" id="luxury-week" aria-labelledby="luxury-title">
          <SectionLabel number="05">ZALORA LUXURY WEEK / 2024</SectionLabel>
          <div className="luxury-layout">
            <div className="luxury-copy">
              <h2 id="luxury-title">ZALORA<br /><em>Luxury Week.</em></h2>
              <p>{projects.luxury.intro}</p>
              <span className="role-line">MY ROLE / {projects.luxury.role}</span>
              <Contribution project={projects.luxury} />
              <div className="project-source-links">
                <PlatformLink href={projects.luxury.links[0].href} label={projects.luxury.links[0].label} />
              </div>
            </div>
            <div className="luxury-visual">
              <figure className="luxury-main-image">
                <img src={asset('luxury-editorial')} alt="As’ad and his co-talent in the ZALORA Luxury Week campaign" loading="lazy" />
                <figcaption>ZALORA LUXURY WEEK 2024</figcaption>
              </figure>
              <div className="luxury-glass" aria-hidden="true" />
              <div className="chrome-flower" aria-hidden="true"><Star /></div>
            </div>
          </div>
        </section>

        <section className="ua-section section-pad" id="under-armour" aria-labelledby="ua-title">
          <SectionLabel number="06">UNDER ARMOUR / CHANNEL MARKETING</SectionLabel>
          <div className="section-heading">
            <h2 id="ua-title">Under <em>Armour.</em></h2>
            <div><p>{projects['under-armour'].intro}</p><span className="role-line">MY ROLE / {projects['under-armour'].role}</span></div>
          </div>
          {uaCategories.map(category => (
            <article className={'ua-project-group ua-theme-' + category.id} key={category.id} aria-labelledby={'ua-' + category.id + '-title'}>
              <div className="ua-group-heading">
                <h3 id={'ua-' + category.id + '-title'}>{category.title}</h3>
                <p>{category.summary}</p>
              </div>
              <dl className="ua-scope">
                {category.details.map(detail => (
                  <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.text}</dd></div>
                ))}
              </dl>
              <div className={'ua-gallery ua-gallery-' + category.id}>
                {category.images.map((image, index) => (
                  <figure key={image.src} className={'ua-image ua-image-' + index}>
                    <div><img src={asset(image.src)} alt={image.alt} loading="lazy" /></div>
                    <figcaption>{image.label}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="ua-source">
                <PlatformLink href={category.sourceLink.href} label={category.sourceLink.label} />
              </div>
            </article>
          ))}
        </section>

        <section className="tabi-section section-pad" id="tabi-talks" aria-labelledby="tabi-title">
          <SectionLabel number="07">TABI TALKS / PODCAST & SOCIAL CONTENT</SectionLabel>
          <div className="tabi-layout">
            <div className="tabi-copy">
              <h2 id="tabi-title">Tabi<br /><em>Talks.</em></h2>
              <p>{projects.tabi.intro}</p>
              <span className="role-line">MY ROLE / {projects.tabi.role}</span>
              <Contribution project={projects.tabi} />
              <div className="podcast-platforms">
                {projects.tabi.links.slice(2).map(link => <PlatformLink key={link.href} href={link.href} label={link.label} />)}
              </div>
            </div>
            <div className="tabi-collage">
              <figure className="tabi-issue tabi-show-cover">
                <img src={publicAsset('images/tabi-cover.jpg')} alt="Official Tabi Talks podcast cover" width="600" height="600" loading="lazy" />
              </figure>
              <figure className="tabi-fashion">
                <img src={asset('tabi-fashion')} alt="Tabi Talks coverage of ETHEREAL by Amni" loading="lazy" />
                <figcaption>MALAYSIAN FASHION COVERAGE</figcaption>
              </figure>
            </div>
          </div>
          <div className="podcast-players" aria-label="Listen to Tabi Talks">
            {podcastEmbeds.map(player => (
              <div className="podcast-player" key={player.name}>
                <div className="podcast-player-heading">
                  <h3>{player.name}</h3>
                </div>
                <iframe
                  title={'Tabi Talks on ' + player.name}
                  src={player.src}
                  width="100%"
                  height={player.height}
                  allow={player.allow}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ))}
          </div>
        </section>



        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <SectionLabel number="08">CONTACT</SectionLabel>
          <div className="contact-top"><Star /></div>
          <h2 id="contact-title">It doesn’t have<br />to <em>end here.</em></h2>
          <div className="contact-bottom">
            <p>Have a role in mind?<br />I’d be happy to chat.</p>
            <div className="email-block">
              <a href="mailto:asadmaula@gmail.com" className="contact-email">asadmaula@gmail.com</a>
              <button className="copy-email" onClick={copyEmail} aria-label="Copy email address">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" /><path d="M15 5V3H3v12h2" stroke="currentColor" strokeWidth="1.4" /></svg>
              </button>
              <span className="copy-status" role="status">{copyStatus}</span>
            </div>
            <div className="contact-socials">
              <PlatformLink href="https://www.linkedin.com/in/asadazran" label="LinkedIn" />
              <PlatformLink href="https://www.instagram.com/asadlaaa" label="Instagram" />
            </div>
          </div>
          <footer className="site-footer">
            <span className="footer-name">As’ad Maula Azran <Star /></span>
            <span>© 2026</span>
          </footer>
        </section>
      </main>
    </>
  );
}

export default App;

