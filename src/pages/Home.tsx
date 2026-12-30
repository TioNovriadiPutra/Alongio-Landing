import { Navbar } from "../components/shared";

const Home = () => {
  return (
    <div className="min-h-screen bg-cream text-ink font-body">
      <Navbar />
      <main
        id="main-content"
        className="mx-auto max-w-[1296px] px-4 py-16 md:px-8 lg:px-[72px] 2xl:max-w-[1440px]"
      />
    </div>
  );
};

export default Home;
