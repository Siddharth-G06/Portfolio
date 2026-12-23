export function Connect() {
  return (
    <section id="contact" className="scroll-mt-8 space-y-3">
      <h2 className="text-lg font-semibold text-neutral-900">Contact</h2>
      <p className="text-sm leading-relaxed text-neutral-700">
        Open to internships, collaborations, and interesting projects in{" "}
        {new Date().getFullYear()}. Reach out by email or on any link below.
      </p>
      <div className="flex flex-wrap gap-5 pt-1 text-sm">
        <a
          href="mailto:siddharthsnuc@gmail.com"
          className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
        >
          siddharthsnuc@gmail.com
        </a>
        <a
          href="https://github.com/Siddharth-G06"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/siddharthganesh06/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
        >
          LinkedIn
        </a>
        <a
          href="https://www.instagram.com/physer_siddhu/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
        >
          Instagram
        </a>
      </div>
    </section>
  );
}
