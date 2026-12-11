import { profile } from "../data/portfolio.js";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Computer Science · Lucknow, India</p>
          <h1>
            Building digital products with <em>purpose.</em>
          </h1>
          <p className="hero-copy">
            I&apos;m Awdhesh, a CSE student and full-stack developer who enjoys
            turning real-world problems into thoughtful, reliable digital
            products.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button secondary"
              href={profile.resume}
              download="Awdhesh-Mishra-Resume.pdf"
            >
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="availability">
            <span className="pulse" aria-hidden="true" />
            Open to software engineering opportunities
          </div>
          <div className="hero-socials" aria-label="Professional profiles">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer">
              LeetCode <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="photo-frame">
            <img
              src={profile.photo}
              alt="Portrait of Awdhesh Mishra"
              width="768"
              height="1024"
              fetchPriority="high"
            />
            <div className="photo-caption">
              <span className="mono">PROFILE / 2026</span>
              <span>Lucknow, India</span>
            </div>
          </div>
          <div className="float-card top">
            <strong>350+</strong>
            <span>problems solved</span>
          </div>
          <div className="float-card bottom">
            <strong>2027</strong>
            <span>B.Tech CSE</span>
          </div>
        </div>
      </div>
    </header>
  );
}
