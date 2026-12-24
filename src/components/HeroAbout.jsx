import { useEffect, useRef, useState } from 'react';
import SKILL_GROUPS from '../data/skills';
import './HeroAbout.css';

const SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

function HeroAbout() {
  const stageRef = useRef(null);
  const heroPhotoRef = useRef(null);
  const transitionPhotoRef = useRef(null);
  const aboutPhotoRef = useRef(null);
  const mobileHeroPhotoRef = useRef(null);
  const mobileAboutPhotoRef = useRef(null);
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    let active = true;
    const portraits = [
      heroPhotoRef.current,
      transitionPhotoRef.current,
      aboutPhotoRef.current,
      mobileHeroPhotoRef.current,
      mobileAboutPhotoRef.current,
    ].filter(Boolean);

    Promise.all(portraits.map((image) => image.decode()))
      .then(() => {
        if (active) setImagesReady(true);
      })
      .catch((error) => {
        console.error('Unable to decode the portfolio portrait images.', error);
        if (active) setImagesReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const supportsViewTimeline =
      CSS.supports('animation-timeline: view()') &&
      CSS.supports('animation-range: entry 0% entry 75%') &&
      CSS.supports('view-timeline-name: --about-section') &&
      CSS.supports('timeline-scope: --about-section');

    if (!stage || supportsViewTimeline) {
      return undefined;
    }

    stage.classList.add('no-view-timeline');
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    stage.querySelectorAll('.scroll-fade-target').forEach((image) => {
      imageObserver.observe(image);
    });
    const aboutSection = stage.querySelector('.about-region');
    const aboutObserver = new IntersectionObserver(
      ([entry]) => {
        stage
          .querySelector('.mobile-photo-sticky')
          ?.classList.toggle('is-about-visible', entry.isIntersecting);
      },
      { threshold: 0 }
    );
    if (aboutSection) aboutObserver.observe(aboutSection);

    return () => {
      imageObserver.disconnect();
      aboutObserver.disconnect();
      stage.classList.remove('no-view-timeline');
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`hero-about-stage${imagesReady ? ' is-ready' : ''}`}
      aria-busy={!imagesReady}
    >
      <div className="hero-about-viewport">
        <div className="mobile-photo-sticky" aria-hidden="true">
          <div className="mobile-photo-frame">
            <img
              ref={mobileHeroPhotoRef}
              src="/me-about-optimized.jpg"
              alt=""
              width="1300"
              height="1486"
              loading="eager"
              className="mobile-stage-photo mobile-stage-photo--hero"
            />
            <img
              ref={mobileAboutPhotoRef}
              src="/me-about.jpg"
              alt=""
              width="666"
              height="1079"
              loading="eager"
              className="mobile-stage-photo mobile-stage-photo--about"
            />
          </div>
        </div>

        <section id="home" className="hero-region" aria-label="Introduction">
          <div className="photo-frame-mover">
            <div className="stage-photo-frame">
              <img
                ref={transitionPhotoRef}
                src="/me-about.jpeg"
                alt=""
                aria-hidden="true"
                width="666"
                height="1079"
                loading="eager"
                className="stage-photo stage-photo--about-transition"
              />
              <img
                ref={heroPhotoRef}
                src="/me-about-optimized.jpg"
                alt="Samarth portrait"
                width="1300"
                height="1486"
                loading="eager"
                className="stage-photo stage-photo--hero scroll-fade-target"
              />
            </div>
          </div>

          <div className="hero-text-layer">
            <div className="hero-inner">
              <h1 className="hero-heading">
                <span className="hero-heading-top">
                  <span>My</span>
                  <span className="hero-heading-line" aria-hidden="true" />
                </span>
                <span className="hero-heading-bottom">Portfolio</span>
              </h1>

              <p className="hero-intro">
                I&apos;m Samarth, an MCA student at PES University. I build
                full-stack and AI/ML projects.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="hero-btn hero-btn-primary">
                  View projects
                </a>
                <a
                  href="/Samarth_Resume.pdf"
                  download
                  target="_blank"
                  rel="noopener"
                  className="hero-btn hero-btn-secondary"
                >
                  Download resume
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-region" aria-label="About Me">
          <div id="about" className="about-anchor" aria-hidden="true" />

          <div className="about-desktop-media">
            <img
              ref={aboutPhotoRef}
              src="/me-about.jpeg"
              alt="Black-and-white side-profile portrait of Samarth facing left"
              width="666"
              height="1079"
              loading="eager"
              className="stage-photo scroll-fade-target"
            />
          </div>

          <div className="about-text-layer">
            <div className="about-inner">
              <h2 className="section-heading">About Me</h2>

              <p className="about-lead">
                I&apos;m an MCA student at PES University focused on
                understanding how software systems work end to end—from data
                pipelines and algorithms to responsive web interfaces.
              </p>

              <div className="about-columns">
                <div className="about-column">
                  <h3 className="about-subheading">What I study</h3>
                  <p className="about-text">
                    My coursework is MCA and I study is focused on web application frameworks,
                    data engineering, networking, algorithms, and AI/ML.
                  </p>
                </div>

                <div className="about-column">
                  <h3 className="about-subheading">What I like building</h3>
                  <p className="about-text">
                    I enjoy building practical full-stack projects, emerging tech—turning raw data and ideas into clean,
                    usable applications.
                  </p>
                </div>
              </div>

              <div className="about-skills">
                <h3 className="about-subheading">Skills</h3>
                <p className="about-skills-list">{SKILLS.join(', ')}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default HeroAbout;
