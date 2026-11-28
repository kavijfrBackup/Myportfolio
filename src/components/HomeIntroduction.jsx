import { Link } from "react-router-dom";
import "./HomeIntroduction.css";

export default function HomeIntroduction() {
  return (
    <aside className="home-introduction">

      <div className="internship-status">
        <span className="availability-dot" />
        AVAILABLE FOR INTERNSHIP
      </div>

      <header className="introduction-heading">
        <h2>
          Building today.
          <span>Engineering tomorrow.</span>
        </h2>

        <p>
          A fourth-year undergraduate passionate about software
          engineering, building reliable digital solutions and
          exploring modern technologies.
        </p>
      </header>

      <div className="journey-sections">

        <article className="journey-section">
          <span className="journey-number">01</span>
          <span className="journey-kanji" aria-hidden="true">創</span>

          <div className="journey-content">
            <h3>Entrepreneurial Journey</h3>
            <p>
              Together with two friends, I co-founded ARQENO,
              a technology and engineering startup that we are
              growing alongside our academic commitments.
            </p>

            <a
              href="https://arqeno.work"
              target="_blank"
              rel="noopener noreferrer"
              className="journey-link"
            >
              Explore ARQENO ↗
            </a>
          </div>
        </article>

        <article className="journey-section">
          <span className="journey-number">02</span>
          <span className="journey-kanji" aria-hidden="true">技</span>

          <div className="journey-content">
            <h3>Currently Building</h3>
            <p>
              Actively working on two commercial software projects
              through ARQENO, gaining hands-on experience in
              collaborative development, software engineering
              and real-world project delivery.
            </p>

            <Link to="/production" className="journey-link">
              Explore commercial projects ↗
            </Link>
          </div>
        </article>

        <article className="journey-section">
          <span className="journey-number">03</span>
          <span className="journey-kanji" aria-hidden="true">道</span>

          <div className="journey-content">
            <h3>Seeking Internship Opportunities</h3>
            <p>
              Looking to contribute to a professional engineering
              team, expand my technical expertise and gain
              meaningful industry experience.
            </p>

            <div className="internship-interests">
              <span>Software Engineering</span>
              <span>Full-Stack Development</span>
              <span>QA &amp; Test Automation</span>
            </div>

            <Link to="/catch-up" className="journey-link">
              Let's connect ↗
            </Link>
          </div>
        </article>

      </div>

      <div className="journey-signature">
        <span lang="ja">私の道</span>
        <span>MY JOURNEY</span>
      </div>

    </aside>
  );
}
