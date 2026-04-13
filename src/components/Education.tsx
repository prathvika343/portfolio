export default function Education() {
  return (
    <section id="education" className="ui-container ui-section">
      <p className="ui-kicker">BACKGROUND</p>
      <h2 className="ui-h2 mt-2">Education</h2>

      <div className="mt-3 ui-p max-w-2xl">
        Foundation in CS fundamentals and practical problem-solving.
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="ui-card ui-card-hover p-6 sm:p-7">
          <p className="ui-kicker">DEGREE</p>
          <p className="mt-2 text-sm font-semibold text-black dark:text-white">
            BCA — Mangalore University
          </p>
          <p className="mt-2 text-sm text-black/65 dark:text-white/65">
            Focused on core CS foundations and software development practices.
          </p>
        </div>
        <div className="ui-card ui-card-hover p-6 sm:p-7">
          <p className="ui-kicker">PRE-UNIVERSITY</p>
          <p className="mt-2 text-sm font-semibold text-black dark:text-white">
            PUC — SMS College
          </p>
          <p className="mt-2 text-sm text-black/65 dark:text-white/65">
            Built a strong base in problem-solving and analytical thinking.
          </p>
        </div>
      </div>
    </section>
  );
}

