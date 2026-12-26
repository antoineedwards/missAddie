import { Link } from "react-router-dom";
import content from "../data/fundContent.json";

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-900 text-stone-100 sm:mt-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-12">
        <div>
          <p className="font-serif text-xl font-semibold sm:text-2xl">{content.fundName}</p>
          <p className="mt-3 max-w-md text-base leading-7 text-stone-300 sm:mt-4">
            {content.tagline}
          </p>
        </div>
        <div className="sm:text-right">
          <div className="flex flex-wrap gap-6 text-base sm:justify-end">
            <Link className="py-1 font-medium transition-colors hover:text-stone-300" to="/about">About</Link>
            <Link className="py-1 font-medium transition-colors hover:text-stone-300" to="/eligibility">Eligibility</Link>
          </div>
          <p className="mt-4 text-base text-stone-300 sm:mt-6">In honor of Viola Minott (Miss Addie)</p>
        </div>
      </div>
    </footer>
  );
}
