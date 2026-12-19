import { Link } from "react-router-dom";
import {
  IoMailOutline,
  IoReceiptOutline,
  IoSnowOutline,
  IoPeopleOutline,
} from "react-icons/io5";
import Header from "../components/Nav/Header";
import Footer from "../components/Footer";
import { AppStoreBanner } from "../components/IosAppStoreBanner";
import { APP_SCREENSHOTS } from "../config/screenshots";
import { GUIDES } from "../data/guides";

const FREE_FEATURES = [
  {
    icon: IoMailOutline,
    title: "Envelopes",
    description:
      "Split money into visual envelopes for groceries, fun, or whatever your life needs. Spend, move, or reset anytime.",
  },
  {
    icon: IoReceiptOutline,
    title: "Bills & Payments",
    description:
      "Track weekly, biweekly, monthly, yearly, and one-time bills, and mark them paid as you go.",
  },
  {
    icon: IoSnowOutline,
    title: "Debt Snowball",
    description:
      "Tackle your smallest balances first and roll each payment into the next debt as it's paid off.",
  },
  {
    icon: IoPeopleOutline,
    title: "Shared Budgets",
    description: "Invite your partner so you both see and edit the same budget, in sync.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-my-blue-dark text-my-white-dark">
      <Header />

      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center px-4 pt-10 pb-16">
        <h1 className="font-display text-3xl sm:text-4xl max-w-xl text-my-white-dark">
          Grandpa-approved envelope budgeting, right on your iPhone
        </h1>
        <p className="text-sm sm:text-base text-my-white-light max-w-md">
          Old-school envelope budgeting, bill tracking, and the debt snowball
          method — no spreadsheets, no complicated charts.
        </p>
        <AppStoreBanner message="Download on the App Store" />
        <p className="text-xs text-my-white-light/70">
          Free on iPhone — no credit card required
        </p>
      </section>

      {/* Screenshots showcase */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-6 justify-center items-stretch overflow-x-auto">
          {APP_SCREENSHOTS.map((shot) => (
            <figure
              key={shot.src}
              className="flex flex-col items-center gap-3 shrink-0 w-[70vw] max-w-[16rem] sm:w-auto sm:max-w-[16rem] mx-auto sm:mx-0"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="rounded-2xl border border-my-white-light/15 shadow-lg w-full"
                loading="lazy"
                width={1284}
                height={2790}
              />
              <figcaption className="text-sm text-my-white-light">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* What's free */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-center mb-8 text-my-white-dark">
            What's free
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FREE_FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-my-black-base/40 rounded-md p-5 flex flex-col gap-2 text-left"
              >
                <Icon className="text-3xl text-my-green-base" aria-hidden="true" />
                <h3 className="text-lg text-my-white-dark">{title}</h3>
                <p className="text-sm text-my-white-light">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal story */}
      <section className="px-4 pb-16">
        <div className="max-w-2xl mx-auto bg-my-green-dark/30 border border-my-green-base/30 rounded-xl p-6 text-center">
          <p className="text-sm sm:text-base text-my-white-light">
            I built Nvelopes for my wife and me — we wanted the clarity of
            classic cash-envelope budgeting without complicated charts or
            another pricey subscription. It's free for everyone now.
          </p>
          <p className="mt-2 text-sm text-my-white-dark">— Lee</p>
        </div>
      </section>

      {/* Guides preview */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-center mb-8 text-my-white-dark">
            Learn more
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                to={`/${guide.slug}`}
                className="bg-my-black-base/40 rounded-md p-5 text-left hover:bg-my-black-base/60 transition-colors"
              >
                <h3 className="text-lg text-my-white-dark mb-1">{guide.title}</h3>
                <p className="text-sm text-my-white-light">{guide.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="flex flex-col items-center gap-4 text-center px-4 pb-16">
        <h2 className="font-display text-2xl text-my-white-dark">Ready to start budgeting?</h2>
        <AppStoreBanner message="Download on the App Store" />
      </section>

      <Footer />
    </div>
  );
}
