import { fetchGitHubRepos } from "@/lib/github";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { Connect } from "@/components/sections/Connect";

export default async function Home() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Siddharth-G06";
  const repos = await fetchGitHubRepos(username);

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6">
      <Navbar />
      <main className="flex-1 space-y-16 py-10">
        <Hero />
        <Projects repos={repos} username={username} />
        <About />
        <Timeline />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
