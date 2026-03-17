const SkillsComponent = () => {
  return (
    <div className="flex-1">
      <div className="flex p-6 @container">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full ring-4 ring-primary/20 h-32 w-32"
              data-alt="Professional portrait of a male software developer"
              style={{
                backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB0gb1w2q_vrvG_jBSJDa7DdSPajUNZqRm3q2Hr1VyL6jhGaZtGASThqPwH9KDqYwQx2sMOZNGZv2l9Jzlf9QerYQGcm2tRWowMKv1J6s2X9AkSHK_5KcqKcXBjpE_Rm6ZQp4ixmTLA2Wx9JzeqIbpIxThkxhC91aiojLESu70RfOpXEqyfSDtutMWQHEGnBno8lAUnqy4S5Pnu3UKYZFIIQkjIbXNpev536POS3YvHXr3wU24nbJXyVq2nxHNG2RdU-cseF8JONBQ")`,
              }}
            ></div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-slate-900 dark:text-slate-100 text-2xl font-bold leading-tight tracking-tight text-center font-display">
                Alex Rivera
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal text-center">
                Senior Full Stack Developer
              </p>
              <div className="mt-2 flex gap-2">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                  Open to Work
                </span>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full text-xs font-semibold">
                  Remote
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 px-6 py-2">
        <div className="flex flex-col items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-primary text-xl font-bold">12+</span>
          <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-bold">
            Years Exp
          </span>
        </div>
        <div className="flex flex-col items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-primary text-xl font-bold">48</span>
          <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-bold">
            Projects
          </span>
        </div>
        <div className="flex flex-col items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-primary text-xl font-bold">15</span>
          <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-bold">
            Awards
          </span>
        </div>
      </div>

      <div className="px-6 py-4">
        <div className="flex items-center justify-between pb-4 pt-4">
          <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight font-display">
            Technical Proficiency
          </h3>
          <span className="text-primary text-sm font-medium cursor-pointer">
            View Details
          </span>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl">code</span>
              </div>
              <div className="flex flex-col items-start">
                <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-tight">
                  React &amp; Next.js
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-0.5">
                  Expert Level • 8 Years Practice
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl">
                  database
                </span>
              </div>
              <div className="flex flex-col items-start">
                <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-tight">
                  PostgreSQL &amp; Prisma
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-0.5">
                  Advanced Level • 5 Years Practice
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl">
                  cloud
                </span>
              </div>
              <div className="flex flex-col items-start">
                <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-tight">
                  AWS Infrastructure
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-0.5">
                  Proficient • 3 Years Practice
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <h3 className="flex items-center justify-start text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight font-display pb-4">
          Career Milestones
        </h3>
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-slate-200 dark:before:via-slate-800 before:to-transparent">
          <div className="relative flex items-center justify-between md:justify-normal">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background-light dark:bg-background-dark text-primary shadow shrink-0 z-10">
              <span className="material-symbols-outlined text-lg fill-icon">
                workspace_premium
              </span>
            </div>
            <div className="w-[calc(100%-3rem)] ml-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800 ">
              <div className="flex items-center">
                <time className="text-xs font-bold uppercase text-primary">
                  Dec 2023
                </time>
              </div>
              <div className="text-slate-900 dark:text-slate-100 font-bold font-display text-left md:text-center">
                Lead Architecture Award
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm text-left md:text-center">
                Recognized for scaling the core microservices infrastructure by
                400% with zero downtime.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark text-slate-400 shrink-0 z-10">
              <span className="material-symbols-outlined text-lg">
                rocket_launch
              </span>
            </div>
            <div className="w-[calc(100%-3rem)] ml-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center">
                <time className="text-xs font-bold uppercase text-slate-400">
                  June 2022
                </time>
              </div>
              <div className="text-slate-900 dark:text-slate-100 font-bold font-display text-left md:text-center    ">
                Product Launch: SaaS Platform
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm text-left md:text-center">
                Successfully steered the launch of the 'Nexus' platform reaching
                10k users in month one.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark text-slate-400 shrink-0 z-10">
              <span className="material-symbols-outlined text-lg">school</span>
            </div>
            <div className="w-[calc(100%-3rem)] ml-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center">
                <time className="text-xs font-bold uppercase text-slate-400">
                  Aug 2020
                </time>
              </div>
              <div className="text-slate-900 dark:text-slate-100 font-bold font-display text-left md:text-center">
                AWS Solutions Architect
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm text-left md:text-center">
                Achieved professional certification in cloud infrastructure
                design and management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsComponent;
