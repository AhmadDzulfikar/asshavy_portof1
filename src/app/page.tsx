import { Desktop } from "@/components/desktop/Desktop";
import { contact, profile } from "@/content/profile";
import { siteUrl } from "@/lib/siteUrl";

const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  url: siteUrl,
  affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Indonesia" },
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  knowsAbout: profile.focusAreas.map(({ label }) => label),
  sameAs: [contact.linkedin, contact.github],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData).replace(/</g, "\\u003c") }}
      />
      <Desktop
        heading={
          <h1 className="sr-only">
            {profile.name}, {profile.role}
          </h1>
        }
      />
      <noscript>
        <style>{`.loader{display:none}`}</style>
        <div className="fixed inset-0 z-[110] overflow-y-auto bg-ink p-6">
          <p className="font-display text-3xl">{profile.name}</p>
          <p className="mt-1 text-gold">{profile.role}</p>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[68ch]">
              {paragraph}
            </p>
          ))}
          <p className="mt-6">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>
            <a href={contact.linkedin}>LinkedIn</a>
          </p>
          <p>
            <a href={contact.github}>GitHub</a>
          </p>
        </div>
      </noscript>
    </>
  );
}
