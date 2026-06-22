import React, { useState } from "react";
import { ChevronDown, ChevronRight, Search, Briefcase, User, Phone, Rocket, MapPin, Wallet, AlertCircle } from "lucide-react";

// ---- Sample data (matches the screenshots) ----
const job = {
  title: "Software Tester",
  company: "Tetra Edge Infra LLP",
  location: "Seshadripuram, Bengaluru/Bangalore",
  fixed: "₹25,000 - ₹50,000",
  earning: "₹50,000",
  salaryRange: "₹25,000 - ₹50,000 monthly",
  tags: ["Work from Office", "Full Time", "Min. 1 year", "Good (Intermediate / Advanced) English"],
  expired: true,
};

const similarJobs = [
  {
    title: "Industrial Automation Engineer",
    company: "Brightech Industrial Automation Private Limited",
    location: "Kumaraswamy Layout, Bengaluru/Bangalore",
    salary: "₹25,000 - ₹40,000*",
    tags: ["Work from Office", "Full Time", "Min. 3 years", "Basic English"],
    color: "#fde68a",
  },
  {
    title: "Full-stack Developer",
    company: "Kiwi Connect",
    location: "Bengaluru/Bangalore",
    salary: "₹30,000 - ₹60,000*",
    tags: ["Work from Office", "Full Time", "Min. 2 years", "Good English"],
    color: "#bfdbfe",
  },
  {
    title: "Collection Executive / Officer",
    company: "Pocketly Infotech Private Limited",
    location: "Kudlu, Bengaluru/Bangalore Region",
    salary: "₹17,000 - ₹25,000*",
    tags: ["Work from Office", "Full Time", "Any experience", "Basic English"],
    color: "#bbf7d0",
  },
  {
    title: "Software Tester",
    company: "Kivi Connect",
    location: "Seshadripuram, Bengaluru/Bangalore",
    salary: "₹40,000 - ₹1,00,000",
    tags: ["Work from Office", "Full Time", "Min. 5 years", "Basic English"],
    color: "#e5e7eb",
  },
  {
    title: "Python Developer",
    company: "Neridio Systems",
    location: "BTM Layout, Bengaluru/Bangalore Region",
    salary: "₹25,000 - ₹35,000*",
    tags: ["Work from Office", "Full Time", "Any experience", "Basic English"],
    color: "#bbf7d0",
  },
];

const findJobsCities = [
  ["Jobs in Agra", "Jobs in Ahmedabad", "Jobs in Ahmednagar"],
  ["Jobs in Ajmer", "Jobs in Aligarh", "Jobs in Amritsar"],
  ["Jobs in Asansol", "Jobs in Aurangabad", "Jobs in Bareilly"],
  ["Jobs in Belagavi", "Jobs in Bengaluru Bangalore", "Jobs in Bhavnagar"],
];

const hireCities = [
  ["Hire in Agra", "Hire in Ahmedabad", "Hire in Ahmednagar"],
  ["Hire in Ajmer", "Hire in Aligarh", "Hire in Amritsar"],
  ["Hire in Asansol", "Hire in Aurangabad", "Hire in Bareilly"],
  ["Hire in Belagavi", "Hire in Bengaluru Bangalore", "Hire in Bhavnagar"],
];

const jobsByDept = [
  ["Admin / Back Office / Computer Operator", "Advertising / Communication", "Aviation & Aerospace"],
  ["Banking / Insurance / Financial Services", "Beauty, Fitness & Personal Care", "Construction & Site Engineering"],
  ["Consulting", "Content, Editorial & Journalism", "CSR & Social Service"],
  ["Customer Support", "Data Science & Analytics", "Delivery / Driver / Logistics"],
];

const otherJobLists = ["Full Time Jobs", "Night Shift Jobs", "Freshers Jobs"];

const faqs = [
  {
    q: "What is the salary for the Software Tester position at Tetra Edge Infra LLP?",
    a: "The salary for this Software Tester role is ₹25,000 - ₹50,000 monthly, with an earning potential of up to ₹50,000.",
  },
  {
    q: "What are the work location and job type for this Software Tester job?",
    a: "This is a Work from Office, Full Time role located in Seshadripuram, Bengaluru/Bangalore.",
  },
  {
    q: "How much experience is required for this Software Tester job?",
    a: "A minimum of 1 year of relevant experience is required for this role.",
  },
];

// ---- Reusable bits ----
function Tag({ icon, children }) {
  return (
    <span style={styles.tag}>
      {icon} {children}
    </span>
  );
}

function FooterColumn({ title, rows, linkColor }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h4 style={styles.footerColTitle}>{title}</h4>
      <div className="jp-footer-grid" style={styles.footerGrid}>
        {rows.map((row, i) => (
          <React.Fragment key={i}>
            {row.map((item) => (
              <a key={item} href="#" style={{ ...styles.footerLink, color: linkColor }}>
                {item}
              </a>
            ))}
          </React.Fragment>
        ))}
      </div>
      <button style={styles.viewMoreBtn}>
        View more <ChevronDown size={14} />
      </button>
    </div>
  );
}

function SimilarJobCard({ job: j }) {
  const initials = j.company
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="jp-similar-job-card" style={styles.similarJobCard}>
      <div style={styles.similarJobLogo(j.color)}>{initials}</div>
      <div style={{ flex: 1 }}>
        <div style={styles.similarJobTitle}>{j.title}</div>
        <div style={styles.similarJobCompany}>{j.company}</div>
        <div style={styles.similarJobLocation}>
          <MapPin size={13} style={{ marginRight: 4, flexShrink: 0 }} />
          {j.location}
        </div>
        <div style={styles.similarJobSalary}>
          <Wallet size={13} style={{ marginRight: 4, flexShrink: 0 }} />
          {j.salary}
        </div>
        <div style={styles.similarJobTagsRow}>
          {j.tags.map((t) => (
            <span key={t} style={styles.smallTag}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <ChevronRight size={20} color="#9ca3af" style={{ flexShrink: 0 }} />
    </div>
  );
}

function FaqItem({ faq, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={styles.faqItem}>
      <button style={styles.faqQuestionBtn} onClick={() => setOpen(!open)}>
        <span>{faq.q}</span>
        <ChevronDown
          size={18}
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }}
        />
      </button>
      {open && <p style={styles.faqAnswer}>{faq.a}</p>}
    </div>
  );
}

// ---- Responsive CSS (handles mobile + tablet breakpoints) ----
function ResponsiveStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      /* ---------- Tablet (<=1024px) ---------- */
      @media (max-width: 1024px) {
        .jp-main-grid {
          grid-template-columns: 1fr !important;
        }
        .jp-right-col {
          order: -1;
        }
        .jp-nav {
          gap: 14px !important;
        }
        .jp-search {
          max-width: 220px !important;
        }
        .jp-footer-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }
        .jp-footer-bottom-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }
      }

      /* ---------- Mobile (<=640px) ---------- */
      @media (max-width: 640px) {
        .jp-header-inner {
          flex-wrap: wrap;
          gap: 12px !important;
          padding: 12px 14px !important;
        }
        .jp-nav {
          display: none !important;
        }
        .jp-search {
          order: 3;
          max-width: 100% !important;
          flex: 1 1 100% !important;
        }
        .jp-employer-login {
          display: none !important;
        }
        .jp-candidate-login {
          padding: 8px 12px !important;
          font-size: 13px !important;
        }

        .jp-main-grid {
          padding: 14px !important;
          gap: 14px !important;
        }

        .jp-card {
          padding: 16px !important;
        }

        .jp-salary-breakdown {
          gap: 24px !important;
          flex-wrap: wrap;
        }

        .jp-similar-job-card {
          flex-wrap: wrap;
        }

        .jp-steps-row {
          flex-wrap: wrap;
          gap: 14px;
        }
        .jp-steps-row > div {
          width: 45% !important;
        }

        .jp-footer {
          padding: 20px 14px !important;
        }
        .jp-footer-grid {
          grid-template-columns: 1fr 1fr !important;
          gap: 10px 16px !important;
        }
        .jp-footer-bottom-grid {
          grid-template-columns: 1fr !important;
          gap: 18px !important;
        }
      }

      @media (max-width: 400px) {
        .jp-footer-grid {
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>
  );
}


export default function JobPortal() {
  const [descOpen, setDescOpen] = useState(true);
  const [faqAllOpen, setFaqAllOpen] = useState(false);

  return (
    <div style={styles.page}>
      <ResponsiveStyles />
      {/* Header */}
      <header style={styles.header}>
        <div className="jp-header-inner" style={styles.headerInner}>
          <div style={styles.logo}>
            apna
            <div style={styles.logoBar} />
          </div>
          <nav className="jp-nav" style={styles.nav}>
            <NavItem label="Jobs" caret />
            <NavItem label="Job Prep" badge />
            <NavItem label="Contests" badge />
            <NavItem label="Degree" badge />
            <NavItem label="Resume Tools" caret />
          </nav>
          <div className="jp-search" style={styles.searchBox}>
            <Search size={16} color="#9ca3af" />
            <input style={styles.searchInput} placeholder="Search jobs..." />
          </div>
          <a href="#" className="jp-employer-login" style={styles.employerLogin}>
            Employer Login
          </a>
          <button className="jp-candidate-login" style={styles.candidateLoginBtn}>
            Candidate Login
          </button>
        </div>
      </header>

      {/* Job title strip (sticky-ish header for scrolled state) */}
      <div style={styles.jobTitleStrip}>
        <div style={styles.jobTitleStripInner}>
          <div style={styles.miniLogo} />
          <div>
            <div style={styles.jobTitleStripTitle}>{job.title}</div>
            <div style={styles.jobTitleStripCompany}>{job.company}</div>
          </div>
        </div>
      </div>

      <main className="jp-main-grid" style={styles.mainGrid}>
        {/* Left column */}
        <div style={styles.leftCol}>
          <section className="jp-card" style={styles.card}>
            <div style={styles.jobHeaderRow}>
              <div style={styles.companyLogo} />
              <div>
                <h1 style={styles.jobTitle}>{job.title}</h1>
                <div style={styles.companyName}>{job.company}</div>
              </div>
            </div>

            <div style={styles.locationRow}>
              <MapPin size={15} style={{ marginRight: 6 }} />
              <span style={styles.locationText}>{job.location}</span>
            </div>

            <div style={styles.salaryRow}>
              <Wallet size={15} style={{ marginRight: 6 }} />
              {job.salaryRange}
            </div>

            <div className="jp-salary-breakdown" style={styles.salaryBreakdown}>
              <div>
                <div style={styles.breakdownLabel}>Fixed</div>
                <div style={styles.breakdownValue}>{job.fixed}</div>
              </div>
              <div>
                <div style={styles.breakdownLabel}>Earning Potential</div>
                <div style={styles.breakdownValue}>{job.earning}</div>
              </div>
            </div>

            <div style={styles.tagsRow}>
              {job.tags.map((t) => (
                <span key={t} style={styles.tag}>
                  {t}
                </span>
              ))}
            </div>

            {job.expired && (
              <div style={styles.expiredBanner}>
                <AlertCircle size={20} color="#dc2626" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={styles.expiredTitle}>This job has expired</div>
                  <div style={styles.expiredSub}>They are no longer accepting applications</div>
                </div>
              </div>
            )}
          </section>

          <section className="jp-card" style={styles.card}>
            <button style={styles.sectionHeaderBtn} onClick={() => setDescOpen(!descOpen)}>
              <span style={styles.sectionHeaderText}>Job Description</span>
              <ChevronDown
                size={18}
                style={{ transform: descOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}
              />
            </button>
            {descOpen && (
              <div style={styles.descBody}>
                <p>
                  We are looking for a detail-oriented Software Tester to join our team in Bengaluru. The ideal
                  candidate will be responsible for identifying bugs, verifying functionality, and ensuring the
                  overall quality of our software products before release.
                </p>
                <p style={{ fontWeight: 600, marginTop: 12 }}>Responsibilities:</p>
                <ul style={styles.descList}>
                  <li>Design, develop, and execute test cases for web and mobile applications</li>
                  <li>Identify, log, and track bugs using standard issue-tracking tools</li>
                  <li>Perform manual and basic automated testing</li>
                  <li>Collaborate with developers to resolve defects</li>
                  <li>Prepare clear test reports and documentation</li>
                </ul>
                <p style={{ fontWeight: 600, marginTop: 12 }}>Requirements:</p>
                <ul style={styles.descList}>
                  <li>Minimum 1 year of experience in software testing</li>
                  <li>Good understanding of QA methodologies and the software development lifecycle</li>
                  <li>Good communication skills in English</li>
                  <li>Willingness to work from office, full time</li>
                </ul>
              </div>
            )}
          </section>

          <section className="jp-card" style={styles.card}>
            <h2 style={styles.sectionTitle}>Similar jobs you can apply for</h2>
            <div style={styles.similarJobsList}>
              {similarJobs.map((j, i) => (
                <SimilarJobCard key={i} job={j} />
              ))}
            </div>
          </section>

          <section className="jp-card" style={styles.card}>
            <div style={styles.faqHeaderRow}>
              <h2 style={styles.sectionTitle}>FAQs about this job</h2>
              <button style={styles.showAllBtn} onClick={() => setFaqAllOpen(!faqAllOpen)}>
                Show all{" "}
                <ChevronDown
                  size={16}
                  style={{ transform: faqAllOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}
                />
              </button>
            </div>
            {faqAllOpen && (
              <div style={{ marginTop: 12 }}>
                {faqs.map((f, i) => (
                  <FaqItem key={i} faq={f} defaultOpen={i === 0} />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right column */}
        <div className="jp-right-col" style={styles.rightCol}>
          <div style={styles.stepsCard}>
            <h3 style={styles.stepsTitle}>Get your dream job in 3 simple steps:</h3>
            <div className="jp-steps-row" style={styles.stepsRow}>
              <Step icon={<Briefcase size={20} color="#ea580c" />} label="Apply for job" />
              <Step icon={<User size={20} color="#ea580c" />} label="Create profile" />
              <Step icon={<Phone size={20} color="#ea580c" />} label="Schedule interview" />
              <Step icon={<Rocket size={20} color="#ea580c" />} label="Get hired" />
            </div>
          </div>

          <div style={styles.loginCard}>
            <h3 style={styles.loginTitle}>Login with Apna and experience more!</h3>
            <ul style={styles.loginList}>
              <li>✔ Personalised job matches</li>
              <li>✔ Direct connect with HRs</li>
              <li>✔ Latest updates on the job</li>
            </ul>
            <div style={styles.phoneMock}>📱</div>
            <button style={styles.createProfileBtn}>
              Create profile <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* Footer link sections */}
      <footer className="jp-footer" style={styles.footer}>
        <FooterColumn title="Find Jobs" rows={findJobsCities} linkColor="#1f2937" />
        <FooterColumn title="Start Hiring" rows={hireCities} linkColor="#b45309" />

        <div style={{ marginBottom: 28 }}>
          <div className="jp-footer-grid" style={styles.footerGrid}>
            {otherJobLists.map((item) => (
              <a key={item} href="#" style={{ ...styles.footerLink, color: "#1f2937" }}>
                {item}
              </a>
            ))}
          </div>
          <button style={styles.viewMoreBtn}>
            View more <ChevronDown size={14} />
          </button>
        </div>

        <FooterColumn title="Jobs by Department" rows={jobsByDept} linkColor="#b45309" />

        <div className="jp-footer-bottom-grid" style={styles.footerBottomGrid}>
          <FooterLinkList title="Links" items={["Download Apna App", "Free Job Alerts", "Careers", "Contact Us", "Vulnerability Disclosure Policy"]} />
          <FooterLinkList title="Legal" items={["Privacy Policy", "User Terms & Conditions"]} />
          <FooterLinkList title="Resources" items={["Blog", "Sitemap"]} />
        </div>
      </footer>
    </div>
  );
}

function NavItem({ label, caret, badge }) {
  return (
    <span style={styles.navItem}>
      {label}
      {badge && <span style={styles.navBadge}>New</span>}
      {caret && <ChevronDown size={14} style={{ marginLeft: 2 }} />}
    </span>
  );
}

function Step({ icon, label }) {
  return (
    <div style={styles.step}>
      <div style={styles.stepIconCircle}>{icon}</div>
      <div style={styles.stepLabel}>{label}</div>
    </div>
  );
}

function FooterLinkList({ title, items }) {
  return (
    <div>
      <h4 style={styles.footerColTitle}>{title}</h4>
      {items.map((item) => (
        <a key={item} href="#" style={{ ...styles.footerLink, display: "block", color: title === "Legal" ? "#b45309" : "#1f2937" }}>
          {item}
        </a>
      ))}
    </div>
  );
}

// ---- Styles ----
const styles = {
  page: { fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "#f3f4f6", color: "#111827", minHeight: "100vh" },

  header: { background: "#ffffff", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 20 },
  headerInner: { maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", gap: 28, padding: "14px 24px" },
  logo: { fontWeight: 800, fontSize: 22, color: "#111827", position: "relative" },
  logoBar: { height: 3, width: "100%", background: "linear-gradient(to right, #22c55e, #f97316)", borderRadius: 2, marginTop: -2 },
  nav: { display: "flex", gap: 22, alignItems: "center" },
  navItem: { fontSize: 14.5, fontWeight: 500, color: "#374151", display: "flex", alignItems: "center", cursor: "pointer", whiteSpace: "nowrap" },
  navBadge: { background: "#f97316", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 4, marginLeft: 6 },
  searchBox: { flex: 1, display: "flex", alignItems: "center", gap: 8, border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 14px", maxWidth: 320 },
  searchInput: { border: "none", outline: "none", fontSize: 14, flex: 1, background: "transparent" },
  employerLogin: { fontSize: 14, color: "#374151", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none" },
  candidateLoginBtn: { background: "#15803d", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap" },

  jobTitleStrip: { background: "#fff", borderBottom: "1px solid #e5e7eb" },
  jobTitleStripInner: { maxWidth: 1280, margin: "0 auto", padding: "14px 24px", display: "flex", gap: 12, alignItems: "center" },
  miniLogo: { width: 36, height: 36, borderRadius: 8, background: "#1e3a8a" },
  jobTitleStripTitle: { fontWeight: 700, fontSize: 16 },
  jobTitleStripCompany: { fontSize: 13, color: "#6b7280" },

  mainGrid: { maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, padding: "20px 24px" },
  leftCol: { display: "flex", flexDirection: "column", gap: 16 },
  rightCol: { display: "flex", flexDirection: "column", gap: 16 },

  card: { background: "#fff", borderRadius: 10, padding: 22, boxShadow: "0 1px 2px rgba(0,0,0,0.04)" },

  jobHeaderRow: { display: "flex", gap: 14, alignItems: "flex-start" },
  companyLogo: { width: 46, height: 46, borderRadius: 8, background: "#1e3a8a", flexShrink: 0 },
  jobTitle: { fontSize: 21, fontWeight: 700, margin: 0 },
  companyName: { fontSize: 14, color: "#6b7280", marginTop: 2 },

  locationRow: { display: "flex", alignItems: "center", color: "#2563eb", fontSize: 14, marginTop: 14, fontWeight: 500 },
  locationText: {},
  salaryRow: { display: "flex", alignItems: "center", color: "#374151", fontSize: 14, marginTop: 8 },

  salaryBreakdown: { display: "flex", gap: 60, background: "#f9fafb", borderRadius: 8, padding: "14px 18px", marginTop: 16 },
  breakdownLabel: { fontSize: 12, color: "#6b7280" },
  breakdownValue: { fontSize: 15, fontWeight: 700, marginTop: 2 },

  tagsRow: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 },
  tag: { fontSize: 12.5, color: "#374151", background: "#f3f4f6", padding: "6px 10px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 },

  expiredBanner: { display: "flex", gap: 10, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "12px 14px", marginTop: 18 },
  expiredTitle: { fontWeight: 700, fontSize: 14.5, color: "#111827" },
  expiredSub: { fontSize: 13, color: "#6b7280", marginTop: 2 },

  sectionHeaderBtn: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, color: "#111827" },
  sectionHeaderText: { fontSize: 17, fontWeight: 700 },
  descBody: { marginTop: 14, fontSize: 14, color: "#374151", lineHeight: 1.7 },
  descList: { margin: "8px 0", paddingLeft: 20 },

  sectionTitle: { fontSize: 17, fontWeight: 700, margin: 0 },
  similarJobsList: { display: "flex", flexDirection: "column", gap: 12, marginTop: 16 },
  similarJobCard: { display: "flex", gap: 12, alignItems: "flex-start", border: "1px solid #e5e7eb", borderRadius: 10, padding: 14, cursor: "pointer" },
  similarJobLogo: (color) => ({ width: 38, height: 38, borderRadius: 8, background: color, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#374151" }),
  similarJobTitle: { fontWeight: 700, fontSize: 15 },
  similarJobCompany: { fontSize: 13, color: "#6b7280", marginTop: 1 },
  similarJobLocation: { display: "flex", alignItems: "center", fontSize: 12.5, color: "#2563eb", marginTop: 6 },
  similarJobSalary: { display: "flex", alignItems: "center", fontSize: 12.5, color: "#374151", marginTop: 4 },
  similarJobTagsRow: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 },
  smallTag: { fontSize: 11, color: "#374151", background: "#f3f4f6", padding: "3px 7px", borderRadius: 5 },

  faqHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  showAllBtn: { display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: "#15803d", fontWeight: 600, fontSize: 14, cursor: "pointer" },
  faqItem: { borderTop: "1px solid #e5e7eb", padding: "12px 0" },
  faqQuestionBtn: { display: "flex", justifyContent: "space-between", width: "100%", background: "none", border: "none", textAlign: "left", fontSize: 14.5, fontWeight: 600, cursor: "pointer", color: "#111827" },
  faqAnswer: { fontSize: 13.5, color: "#6b7280", marginTop: 8, lineHeight: 1.6 },

  stepsCard: { background: "#fff", borderRadius: 10, padding: 20 },
  stepsTitle: { fontSize: 15, fontWeight: 700, marginBottom: 16 },
  stepsRow: { display: "flex", justifyContent: "space-between" },
  step: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "23%" },
  stepIconCircle: { width: 44, height: 44, borderRadius: "50%", background: "#fff7ed", display: "flex", alignItems: "center", justifyContent: "center" },
  stepLabel: { fontSize: 12, textAlign: "center", color: "#374151" },

  loginCard: { background: "#eff6ff", borderRadius: 10, padding: 20 },
  loginTitle: { fontSize: 16, fontWeight: 700, color: "#1e3a8a", marginBottom: 14 },
  loginList: { listStyle: "none", padding: 0, margin: 0, fontSize: 13.5, color: "#1f2937", display: "flex", flexDirection: "column", gap: 8 },
  phoneMock: { fontSize: 60, textAlign: "center", margin: "20px 0" },
  createProfileBtn: { width: "100%", background: "#15803d", color: "#fff", border: "none", padding: "12px 0", borderRadius: 8, fontWeight: 600, fontSize: 14.5, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 },

  footer: { maxWidth: 1280, margin: "20px auto 0", background: "#fff", padding: "30px 24px", borderTop: "1px solid #e5e7eb" },
  footerColTitle: { fontSize: 15, fontWeight: 700, marginBottom: 12 },
  footerGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px 30px" },
  footerLink: { fontSize: 13.5, textDecoration: "none" },
  viewMoreBtn: { display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", fontWeight: 600, fontSize: 13.5, color: "#111827", marginTop: 14, cursor: "pointer" },
  footerBottomGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 30, borderTop: "1px solid #e5e7eb", paddingTop: 24, marginTop: 10 },
};
