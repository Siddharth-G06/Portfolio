import Image from "next/image";

const RESUME_URL =
  "https://drive.google.com/file/d/1jZoViWDzvaN-RdRyjBAMU1Vxmtv6RNsX/view?usp=sharing";

export function Hero() {
  return (
    <section className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Siddharth G
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            AI &amp; Data Science Student · Seeking ML &amp; Backend Roles
          </p>
        </div>

        <p className="max-w-lg text-sm leading-relaxed text-neutral-700">
          Dual-degree undergraduate at Shiv Nadar University Chennai and IIT
          Madras. I build ML systems, LLM-powered backends, and data pipelines.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
          <a
            href="mailto:siddharthsnuc@gmail.com"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Email
          </a>
          <a
            href="https://github.com/Siddharth-G06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/siddharthganesh06/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            LinkedIn
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Resume
          </a>
        </div>
      </div>

      <Image
        src="/ProfilePic.jpeg"
        alt="Siddharth G"
        width={112}
        height={112}
        priority
        className="h-28 w-28 shrink-0 rounded-md border border-neutral-200 object-cover object-top"
      />
    </section>
  );
}
