import { skills } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">03 / Toolkit</p>
          <h2>Tools for turning ideas into something real.</h2>
          <p>
            The technologies I use to build reliable products and keep learning
            every day.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map(({ title, items }) => (
            <div className="skill-card reveal" key={title}>
              <h3>{title}</h3>
              <div className="skill-list">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
