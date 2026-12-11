import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Awdhesh Mishra</span>
        <span className="mono">DESIGNED + BUILT WITH CARE</span>
        <span className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">
            LeetCode
          </a>
        </span>
      </div>
    </footer>
  );
}
