import { SectionHeader } from "../components/SectionHeader";
import content from "../data/fundContent.json";

const imageModules = import.meta.glob("../assets/images/*", { eager: true, import: "default" }) as Record<string, string>;

function resolveImage(filename: string): string | undefined {
  if (!filename) return undefined;
  const key = `../assets/images/${filename}`;
  return imageModules[key];
}

export function Administrators() {
  const categories = ["Executive Committee", "Advisory Board"];

  return (
    <main className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16">
      <SectionHeader eyebrow="Our people" title="Fund administrators">
        The fund is guided by community members who bring care, accountability, and practical
        experience to every decision.
      </SectionHeader>

      {categories.map((category) => (
        <section className="mt-12 sm:mt-14" key={category}>
          <h2 className="font-serif text-2xl text-brand-900 sm:text-3xl">{category}</h2>
          <div className="mt-5 grid gap-5 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.administrators
              .filter((person) => person.category === category)
              .map((person) => {
                const [role, responsibility] = person.role.split(" & ");
                const imageSrc = resolveImage(person.image);
                return (
                  <article
                    className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-stone-200 sm:p-7"
                    key={person.name}
                  >
                    <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-md">
                      <img
                        src={imageSrc}
                        alt={person.name}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl text-brand-900 sm:mt-5">
                      {person.name}
                    </h3>
                    <p className="mt-1.5 text-base text-stone-600 sm:text-lg">{role}</p>
                    {responsibility && (
                      <span className="mt-3 inline-block rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-bold uppercase tracking-wide text-brand-700">
                        {responsibility}
                      </span>
                    )}
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
}
