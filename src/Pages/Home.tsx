import Header from "../components/Nav/Header";
import { AppStoreBanner } from "../components/IosAppStoreBanner";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-my-blue-dark text-my-white-dark">
      <Header
        links={[
          { label: "Support", href: "/support" },
          { label: "Feedback", href: "/feedback" },
          { label: "Privacy", href: "/privacy" },
        ]}
      />
      <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full px-4 py-12 text-center">
        <h1 className="text-3xl text-my-white-dark">Welcome to Nvelopes</h1>
        <p className="text-sm text-my-white-light max-w-md">
          Old School Budgeting for the Digital Age
        </p>
        <AppStoreBanner appStoreId="" message="Download on the App Store" />
      </div>
    </div>
  );
}
