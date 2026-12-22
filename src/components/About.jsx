import SKILL_GROUPS from '../data/skills';
import './About.css';

const SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-heading">About</h2>

        <p className="about-lead">
          I&apos;m an MCA student at PES University focused on understanding how
          software systems work end to end—from data pipelines and algorithms to
          responsive web interfaces.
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
    </section>
  );
}

export default About;
