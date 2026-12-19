import { Link } from "react-router-dom";
import Header from "../components/Nav/Header";
import Footer from "../components/Footer";
import { AppStoreBanner } from "../components/IosAppStoreBanner";
import { GUIDES } from "../data/guides";

export default function Guides() {
  return (
    <div className="min-h-screen flex flex-col bg-my-blue-dark text-my-white-dark">
      <Header />
      <div className="flex-1 flex flex-col items-center px-4 pt-10 pb-16">
        <h1 className="font-display text-2xl sm:text-3xl text-my-white-dark mb-2">
          Budgeting guides
        </h1>
        <p className="text-sm text-my-white-light max-w-md text-center mb-10">
          Plain-language explainers on envelope budgeting and paying off debt
          — and how to put them to work in Nvelopes.
        </p>

        <div className="w-full max-w-2xl flex flex-col gap-4 mb-12">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/${guide.slug}`}
              className="bg-my-black-base/40 rounded-md p-5 text-left hover:bg-my-black-base/60 transition-colors"
            >
              <h2 className="text-lg text-my-white-dark mb-1">{guide.title}</h2>
              <p className="text-sm text-my-white-light">{guide.summary}</p>
            </Link>
          ))}
        </div>

        <AppStoreBanner message="Download on the App Store" />
      </div>
      <Footer />
    </div>
  );
}
