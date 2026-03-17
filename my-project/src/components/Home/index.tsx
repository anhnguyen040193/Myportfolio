import { Link } from "react-router-dom";

const HomeComponent = () => {
const HERO_IMAGE_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-KL60Fn_yLfWku3jVgLp18XMSTmfiojThF8u7oiPAW6vbi8icUOLfc_hsaRjnUf1eSVq-7aKEDAg5QYu1M2ZPG_zxqqe3FJSmxK0LvRvO60mW19qZqXrR_Gsy6DNtFGe8_BKxz9NB5S1-sFdZ596PtwyuNWGGH2Qphzs-IfVzwLp7QuJVowdxRZCWkcwNxqtC2790pUM-iGYx3mbTTTBDFLJlOqV8FsQ-A7laeEjQp3k8dvm1ouvz9Z83yqsPGr6YoUdnX-T3Ezo'

  return (
    <main className="flex-1 flex flex-col items-center justify-center py-4 px-4">
    <div className="max-w-4xl w-full flex flex-col items-center text-center gap-4">
      {/* Hero Header Section */}
      <div className="relative group">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-100 opacity-50" aria-hidden />
        <div className="relative flex flex-col items-center gap-4">
          {/* Headshot */}
          <div className="size-30 md:size-40 rounded-full border-4 border-primary/30 p-1 bg-background-dark/50 overflow-hidden">
            <div
              className="w-full h-full rounded-full bg-cover bg-center bg-slate-200 dark:bg-slate-800"
              role="img"
              aria-label="Professional headshot of a smiling male creative designer"
              style={{ backgroundImage: `url('${HERO_IMAGE_URL}')` }}
            />
          </div>
          {/* Intro Text */}
          <div className="space-y-4">
            <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Available for freelance</h2>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Hi, I'm <span className="text-primary">Alex Rivera</span>
            </h3>
            <p className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              UX/UI Designer & Full-stack Developer
            </p>
            <p className="text-base md:text-lg text-slate-500 dark:text-slate-500 max-w-xl mx-auto leading-relaxed">
              Delivering high-quality digital experiences that merge form and function. I build products that are beautiful, accessible, and performant.
            </p>
          </div>
          {/* CTA Buttons */}
          <div className="flex justify-center items-center gap-4 w-full sm:w-auto pt-4">
            <Link to="/work">
            <button type="button" className="flex items-center justify-center gap-2 min-w-[180px] bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 cursor-pointer">
              View Projects
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
            </Link>
           
            {/* <button type="button" className="flex items-center justify-center gap-2 min-w-[180px] bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 h-12 px-8 rounded-xl font-bold transition-all border border-slate-300 dark:border-slate-700">
              Contact Me
              <span className="material-symbols-outlined text-sm">mail</span>
            </button> */}
          </div>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl mt-12">
        <div className="flex flex-col gap-1 rounded-2xl p-6 bg-white/5 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 backdrop-blur-sm">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">Experience</p>
          <p className="text-3xl font-bold text-primary">5+ Yrs</p>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl p-6 bg-white/5 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 backdrop-blur-sm">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">Projects</p>
          <p className="text-3xl font-bold text-primary">40+</p>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl p-6 bg-white/5 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 backdrop-blur-sm col-span-2 md:col-span-1">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">Clients</p>
          <p className="text-3xl font-bold text-primary">20+</p>
        </div>
      </div>
    </div>
  </main>
  )
}

export default HomeComponent;