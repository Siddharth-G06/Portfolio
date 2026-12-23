export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 py-6 text-sm text-neutral-500">
      <span>© {new Date().getFullYear()} Siddharth G</span>
      <div className="flex flex-wrap gap-5">
        <a
          href="https://github.com/Siddharth-G06"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-900"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/siddharthganesh06/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-900"
        >
          LinkedIn
        </a>
        <a
          href="https://www.instagram.com/physer_siddhu/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-900"
        >
          Instagram
        </a>
        <a href="mailto:siddharthsnuc@gmail.com" className="hover:text-neutral-900">
          Email
        </a>
      </div>
    </footer>
  );
}
