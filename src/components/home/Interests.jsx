import React from "react";
import Reveal from "../Reveal";

const INTERESTS = [
  {
    title: "Fitness & Wellness", icon: "fas fa-dumbbell",
    description: "Passionate about maintaining physical and mental well-being through structured fitness routines and mindful practices.",
    details: ["Certified fitness and nutrition specialist from INFS", "Regular strength training and cardio routines", "Mindfulness and meditation practices", "Holistic approach to health and wellness"],
    link: { text: "INFS Certification", url: "https://infs.co.in" },
  },
  {
    title: "Continuous Learning", icon: "fas fa-graduation-cap",
    description: "Always exploring new technologies, industry trends, and best practices to stay at the forefront of innovation.",
    details: ["Regular reading of tech publications and research papers", "Attending conferences and webinars", "Hands-on experimentation with emerging technologies", "Building small tools and experiments on GitHub"],
    link: { text: "InfoQ", url: "https://www.infoq.com" },
  },
  {
    title: "Travel & Culture", icon: "fas fa-globe-americas",
    description: "Exploring diverse cultures and destinations to gain new perspectives and broaden understanding of the world.",
    details: ["Cultural immersion and local cuisine exploration", "Photography and travel documentation", "Planning future adventures and destinations"],
  },
  {
    title: "Culinary Arts", icon: "fas fa-utensils",
    description: "Experimenting with international cuisines and cooking techniques as a creative outlet and social activity.",
    details: ["International cuisine experimentation", "Hosting dinner parties and cooking for friends", "Learning traditional cooking techniques", "Exploring the intersection of food and culture"],
  },
];

const Interests = () => (
  <div className="container">
    <Reveal as="section" className="section" style={{ paddingTop: 0 }}>
      <div className="grid grid-auto-lg">
        {INTERESTS.map((interest) => (
          <div key={interest.title} className="card card-pad" style={{ padding: "var(--space-md)" }}>
            <div className="spread" style={{ alignItems: "flex-start", marginBottom: "var(--space-2xs)" }}>
              <span className="icon-tile"><i className={interest.icon}></i></span>
              {interest.stat && <span className="tag tag-accent">{interest.stat}</span>}
            </div>
            <h3 style={{ fontSize: "var(--fs-md)" }}>{interest.title}</h3>
            <p style={{ fontSize: "var(--fs-sm)", color: "var(--color-text-secondary)", margin: "var(--space-2xs) 0 var(--space-sm)" }}>{interest.description}</p>
            <ul className="stack" style={{ '--gap': '0.3rem', marginBottom: interest.link ? "var(--space-sm)" : 0 }}>
              {interest.details.map((d) => (
                <li key={d} className="cluster" style={{ '--gap': '0.5rem', fontSize: "var(--fs-sm)", flexWrap: "nowrap", alignItems: "flex-start" }}>
                  <i className="fas fa-check" style={{ color: "var(--color-accent)", fontSize: "0.7rem" }} aria-hidden="true"></i> {d}
                </li>
              ))}
            </ul>
            {interest.link && (
              <a href={interest.link.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <i className="fas fa-external-link-alt" aria-hidden="true"></i> {interest.link.text}
              </a>
            )}
          </div>
        ))}
      </div>
    </Reveal>

  </div>
);

export default Interests;
