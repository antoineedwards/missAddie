import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { SectionHeader } from "../components/SectionHeader";
import content from "../data/fundContent.json";
import residents from "../assets/images/moore_town_residents.jpg";

export function Principles() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16">
      <SectionHeader eyebrow="Our commitments" title="Principles that shape every decision">
        These are the values we return to as we support learners and steward community contributions.
      </SectionHeader>

      <img
        src={residents}
        className="mt-10 aspect-[4/3] w-full rounded-xl object-cover shadow-md sm:mt-12"
        alt="Moore Town residents gathering."
      />

      <div className="mt-10 divide-y divide-stone-200 sm:mt-12">
        {content.keyPrinciples.map((principle, index) => (
          <article
            className="flex flex-col gap-3 py-8 sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4 sm:py-9"
            key={principle.title}
          >
            {/* Number */}
            <span className="font-serif text-3xl text-brand-700 sm:text-4xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-serif text-2xl text-brand-900 sm:text-3xl">{principle.title}</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">{principle.description}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
