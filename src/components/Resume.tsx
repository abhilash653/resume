import { resumeData } from '../data/resume';

function formatLink(value: string) {
  return value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      <div className="section-rule" />
    </div>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="bullet-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ContactLine({ label, value }: { label: string; value: string }) {
  return (
    <p className="contact-line">
      <span className="contact-label">{label}:</span> {value}
    </p>
  );
}

export default function Resume() {
  return (
    <article className="resume-paper" aria-label="Resume">
      <header className="resume-header">
        <h1 className="resume-name">{resumeData.name}</h1>

        <div className="contact-grid">
          <div>
            <ContactLine label="Email" value={resumeData.contacts.email} />
            <ContactLine label="LinkedIn" value={formatLink(resumeData.contacts.linkedin)} />
          </div>
          <div>
            <ContactLine label="Phone" value={resumeData.contacts.phone} />
            <ContactLine label="GitLab" value={formatLink(resumeData.contacts.gitlab)} />
          </div>
        </div>

        <p className="contact-center">
          <span className="contact-label">GitHub:</span> {formatLink(resumeData.contacts.github)}
        </p>
      </header>

      <section className="section-block">
        <SectionTitle>Education</SectionTitle>
        <div className="stack">
          {resumeData.education.map((item) => (
            <div key={`${item.institution}-${item.period}`} className="entry">
              <div className="entry-head">
                <span className="entry-title">{item.institution}</span>
                <span className="entry-period">{item.period}</span>
              </div>
              <p className="entry-body">{item.degree}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionTitle>Work Experience</SectionTitle>
        <div className="stack">
          {resumeData.experience.map((item) => (
            <div key={`${item.title}-${item.period}`} className="entry">
              <div className="entry-head">
                <span className="entry-title">{item.title}</span>
                <span className="entry-period">{item.period}</span>
              </div>
              <BulletList items={item.bullets} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionTitle>Internship Projects</SectionTitle>
        <div className="stack">
          {resumeData.internshipProjects.map((item) => (
            <div key={item.title} className="entry">
              <p className="entry-title entry-title--project">{item.title}</p>
              <BulletList items={item.bullets} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionTitle>Hackathon & Personal Projects</SectionTitle>
        <div className="stack">
          {resumeData.hackathonProjects.map((item) => (
            <div key={item.title} className="entry">
              <p className="entry-title entry-title--project">{item.title}</p>
              <BulletList items={item.bullets} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionTitle>Skills</SectionTitle>
        <div className="stack">
          {resumeData.skills.map((item) => (
            <p key={item.category} className="skills-line">
              <span className="entry-title">{item.category}:</span> {item.items.join(', ')}
            </p>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionTitle>Certifications</SectionTitle>
        <BulletList items={resumeData.certifications} />
      </section>
    </article>
  );
}
