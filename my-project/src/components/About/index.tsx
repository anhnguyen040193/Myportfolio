const AboutComponent = () => {
  return (
    <main className="flex-1 pb-24">
      <section className="mt-4">
        <div className="flex items-center justify-between px-4 pb-3">
          <h2 className="text-xl font-bold tracking-tight text-primary">
            Academic Degrees
          </h2>
          <span className="material-symbols-outlined text-primary/50">
            school
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex gap-4 bg-background-light dark:bg-background-dark px-4 py-4 border-b border-slate-100 dark:border-slate-800/50">
            <div className="bg-primary/10 flex items-center justify-center rounded-xl size-16 shrink-0 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-3xl">
                account_balance
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center items-start">
              <div className="flex justify-between items-start">
                <p className="text-base font-bold leading-snug text-left">
                  Master of Science in Computer Science
                </p>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mt-0.5 text-left">
                Stanford University
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="material-symbols-outlined text-xs text-slate-400">
                  calendar_today
                </span>
                <p className="text-slate-500 dark:text-slate-500 text-xs text-left">
                  Sep 2018 - Jun 2020
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-4 bg-background-light dark:bg-background-dark px-4 py-4 border-b border-slate-100 dark:border-slate-800/50">
            <div className="bg-primary/10 flex items-center justify-center rounded-xl size-16 shrink-0 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-3xl">
                palette
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center items-start ">
              <p className="text-base font-bold leading-snug text-left">
                Bachelor of Design
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mt-0.5 text-left">
                Rhode Island School of Design
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="material-symbols-outlined text-xs text-slate-400">
                  calendar_today
                </span>
                <p className="text-slate-500 dark:text-slate-500 text-xs text-left">
                  Sep 2014 - May 2018
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-8">
        <div className="flex items-center justify-between px-4 pb-3">
          <h2 className="text-xl font-bold tracking-tight text-primary">
            Specialized Certifications
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 px-4">
          <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="flex  items-start gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                <div className="flex h-full w-full items-center justify-center">
                  <span className="material-symbols-outlined text-primary">
                    workspace_premium
                  </span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center items-start">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-left">
                  AWS Certified Solutions Architect
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 text-left">
                  Amazon Web Services
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-wider">
                  <span className="flex items-center gap-1 text-slate-400 text-left">
                    <span className="material-symbols-outlined text-[14px]">
                      event_available
                    </span>
                    Issued: Jan 2023
                  </span>
                  <span className="flex items-center gap-1 text-slate-400 text-left">
                    <span className="material-symbols-outlined text-[14px]">
                      event_busy
                    </span>
                    Expires: Jan 2026
                  </span>
                </div>
              </div>
            </div>
            {/* <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-base">
                visibility
              </span>
              View Certificate
            </button> */}
          </div>
         
        </div>
      </section>
    </main>
  );
};

export default AboutComponent;
