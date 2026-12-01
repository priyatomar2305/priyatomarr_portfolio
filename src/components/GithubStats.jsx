import { useState } from "react";
import { Github } from "lucide-react";

const username = "priyatomar2305";

const cards = [
  {
    title: "GitHub Statistics",
    description: "Repository and coding activity",
    src: `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${username}&theme=default`,
    alt: "GitHub statistics",
  },
  {
    title: "Contribution Streak",
    description: "Consistency and contribution history",
    src: `https://streak-stats.demolab.com/?user=${username}&theme=default&hide_border=true&background=F7F6F2&ring=788B58&fire=788B58&currStreakLabel=596B3D&sideLabels=596B3D&dates=777A71`,
    alt: "GitHub contribution streak",
  },
];

function GithubCard({ title, description, src, alt, streak }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-sand bg-paper p-3">
      <h3 className="font-heading text-sm font-semibold text-ink">{title}</h3>
      <p className="mb-3 mt-1 text-xs text-ink/60">{description}</p>

      <div className="flex min-h-[125px] flex-1 items-center justify-center overflow-hidden">
        {failed ? (
          <p className="text-center text-xs text-ink/60">
            Statistics temporarily unavailable.
          </p>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`block h-auto w-full object-contain ${
              streak ? "max-h-[125px]" : "max-h-[145px]"
            }`}
          />
        )}
      </div>
    </article>
  );
}

export default function GithubStats() {
  return (
    <section className="container py-10 sm:py-12">
      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.85fr_1fr_1fr] lg:gap-5">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-olive">
            Open Source
          </p>

          <h2 className="font-heading text-xl font-bold tracking-tight text-ink sm:text-2xl">
            GitHub Activity
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-ink/65">
            Building projects, exploring technologies and improving my
            development skills through consistent practice.
          </p>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-olive transition-colors hover:text-ink"
          >
            <Github size={14} />
            View GitHub Profile
          </a>
        </div>

        {cards.map((card, index) => (
          <GithubCard key={card.title} {...card} streak={index === 1} />
        ))}
      </div>
    </section>
  );
}
