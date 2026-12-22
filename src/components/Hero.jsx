import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-media">
        <img
          src="/me.jpeg"
          alt="Samarth standing in an art gallery"
          loading="eager"
          className="hero-image"
        />
      </div>

      <div className="hero-content">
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
  );
}

export default Hero;
