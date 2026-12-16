import Image from "next/image";
import { profile, about, award, cases, skills } from "@/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.role,
  url: "https://gordeusdev.vercel.app",
  image: "https://gordeusdev.vercel.app/perfil.jpg",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Belo Horizonte", addressRegion: "MG", addressCountry: "BR" },
  worksFor: { "@type": "Organization", name: "Aure Digital" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade FUMEC" },
  award: `${award.title} (${award.issuer})`,
  knowsAbout: ["TypeScript", "Node.js", "Next.js", "React", "PostgreSQL", "Segurança de aplicações"],
  sameAs: [profile.linkedin, profile.github],
};

export default function Home() {
  return (
    <main className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <header className="top">
        <a href="#" className="brand">{profile.name}</a>
        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#trabalho">Trabalho</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="intro">
        <Image
          src="/perfil.jpg"
          alt={profile.fullName}
          width={112}
          height={112}
          className="photo"
          priority
        />
        <div>
          <h1>{profile.fullName}</h1>
          <p className="role">{profile.role}</p>
          <p className="lead">
            Construo sistemas web de ponta a ponta, com foco em banco de dados,
            integrações e segurança. Hoje na Aure Digital, em {profile.location}.
          </p>
          <p className="links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
            <a href={profile.resume} download>Currículo (PDF)</a>
          </p>
        </div>
      </section>

      <section id="sobre">
        <h2>Sobre</h2>
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="award">
          <p className="award-title">
            {award.title} <span>{award.issuer}, {award.date}</span>
          </p>
          <p>{award.text}</p>
        </div>
      </section>

      <section id="trabalho">
        <h2>Trabalho</h2>
        <p className="muted">
          Os sistemas da Aure Digital são privados. Aqui está o problema, o que eu fiz e com o quê.
        </p>
        {cases.map((c) => (
          <article key={c.title} className="case">
            <div className="case-head">
              <h3>{c.title}</h3>
              <span>{c.where}, {c.period}</span>
            </div>
            <p>{c.summary}</p>
            <ul>
              {c.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="stack">{c.stack.join(" / ")}</p>
            {c.images && (
              <div className="shots">
                {c.images.map((img) => (
                  <a key={img.src} href={img.src} target="_blank" rel="noreferrer">
                    <Image src={img.src} alt={img.alt} width={640} height={400} />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>

      <section id="habilidades">
        <h2>Habilidades</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contato">
        <h2>Contato</h2>
        <p>
          Aberto a vagas de Full Stack ou Back-end, remoto ou híbrido. O jeito mais rápido de falar comigo é por{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a> ou pelo{" "}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
        </p>
      </section>

      <footer>{profile.fullName}, {new Date().getFullYear()}</footer>
    </main>
  );
}
