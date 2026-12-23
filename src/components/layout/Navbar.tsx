import Link from "next/link";

const RESUME_URL =
  "https://drive.google.com/file/d/1oGPXqQwOgd9gxkfD4NpQNEDt0BNT8lWj/view?usp=sharing";

export function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 py-6">
      <Link href="/" className="text-base font-semibold text-neutral-900">
        Siddharth G
      </Link>
      <nav className="flex flex-wrap items-center gap-5 text-sm text-neutral-600">
        <a href="#work" className="hover:text-neutral-900">
          Projects
        </a>
        <a href="#about" className="hover:text-neutral-900">
          About
        </a>
        <a href="#journey" className="hover:text-neutral-900">
          Education
        </a>
        <a href="#contact" className="hover:text-neutral-900">
          Contact
        </a>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-900"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
