import "./Contact.css";

const team = [
  {
    name: "JiØs",
    role: "Product Designer",
    org: "Smart System Research Lab",
    gender: "male",
    initials: "JØ",
  },
  {
    name: "Bankey",
    role: "Frontend Developer",
    org: "Smart System Research Lab",
    gender: "male",
    initials: "BK",
  },
  {
    name: "Faith",
    role: "Backend Developer",
    org: "Smart System Research Lab",
    gender: "male",
    initials: "FT",
  },
  {
    name: "Bunmi",
    role: "Lead Developer",
    org: "Smart System Research Lab",
    gender: "female",
    initials: "BM",
  },
];

function MaleAvatar({ initials }) {
  return (
    <div className="avatar-wrap male">
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="avatar-svg"
      >
        <circle cx="50" cy="50" r="50" fill="#0f4c81" />
        <circle cx="50" cy="38" r="18" fill="#1a6bb5" />
        <ellipse cx="50" cy="95" rx="28" ry="22" fill="#1a6bb5" />
        <text
          x="50"
          y="44"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontFamily="Segoe UI, sans-serif"
          fontWeight="bold"
          dominantBaseline="middle"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}

function FemaleAvatar({ initials }) {
  return (
    <div className="avatar-wrap female">
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="avatar-svg"
      >
        <circle cx="50" cy="50" r="50" fill="#8b4a8b" />
        <circle cx="50" cy="38" r="18" fill="#a85fa8" />
        <ellipse cx="50" cy="95" rx="30" ry="22" fill="#a85fa8" />
        {/* Hair */}
        <ellipse cx="50" cy="22" rx="19" ry="10" fill="#5c2d5c" />
        <ellipse cx="32" cy="32" rx="7" ry="14" fill="#5c2d5c" />
        <ellipse cx="68" cy="32" rx="7" ry="14" fill="#5c2d5c" />
        <text
          x="50"
          y="44"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontFamily="Segoe UI, sans-serif"
          fontWeight="bold"
          dominantBaseline="middle"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}

function TeamCard({ member }) {
  return (
    <div className="team-card">
      {member.gender === "female" ? (
        <FemaleAvatar initials={member.initials} />
      ) : (
        <MaleAvatar initials={member.initials} />
      )}
      <h3>{member.name}</h3>
      <span className="team-role">{member.role}</span>
      <span className="team-org">{member.org}</span>
      <div className="team-socials">
        <a href="#" className="social-btn">
          ✉
        </a>
        <a href="#" className="social-btn">
          in
        </a>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-badge">OUR TEAM</span>
          <h1>Meet the People Behind SME App</h1>
          <p>
            We are a passionate team from the Smart System Research Lab,
            building tools that empower businesses across Nigeria and beyond.
          </p>
        </div>
      </section>

      <section className="contact-org">
        <div className="org-card">
          <div className="org-icon">🏛️</div>
          <div>
            <h3>Smart System Research Lab</h3>
            <p>
              A forward-thinking research organisation dedicated to building
              intelligent, scalable digital solutions for emerging markets. SME
              App is our upcoming flagship product.
            </p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="section-header">
          <span className="section-badge">THE TEAM</span>
          <h2>The Builders</h2>
          <p>Four people. One mission. Empowering every SME in Nigeria.</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Contact;
