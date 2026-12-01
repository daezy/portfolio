import Container from "@/components/Container";

const resumes = [
  { title: "Software engineering", focus: "APIs, payments, React applications, Python, live streaming, and production delivery.", file: "Software_Engineer" },
  { title: "Blockchain engineering", focus: "Solana and Rust/Anchor programs, private trading, wallets, and EVM integrations.", file: "Blockchain" },
];

export default function Resumes() {
  return (
    <section id="resumes" aria-labelledby="resumes-heading">
      <Container>
        <h2 id="resumes-heading" className="font-display font-bold text-h2 text-white mb-3">Résumés</h2>
        <p className="max-w-[65ch] text-[#C5C8D3] text-base leading-7">
          Choose the version closest to your role. Each covers the same employment
          history, with the relevant experience brought forward.
        </p>
        <ul className="mt-8 divide-y divide-white/10">
          {resumes.map((resume) => (
            <li key={resume.file} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-white text-xl font-semibold">{resume.title}</h3>
                <p className="mt-1 text-base text-[#C5C8D3]">{resume.focus}</p>
              </div>
              <a href={`/resumes/Daniel_Onoriode_Ezet_Resume_${resume.file}.pdf`} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[#4A9EFF] underline underline-offset-4 hover:text-white" aria-label={`View ${resume.title} résumé PDF`}>
                View PDF
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[65ch] text-base leading-7 text-[#C5C8D3]">
          For a public backend example, explore{" "}
          <a href="https://github.com/daezy/emberline" target="_blank" rel="noopener noreferrer" className="text-[#4A9EFF] underline underline-offset-4 hover:text-white">Emberline on GitHub</a>:
          a NestJS service with PostgreSQL-backed scheduling, readiness checks,
          and failure notifications.
        </p>
      </Container>
    </section>
  );
}
