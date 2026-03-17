import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import './App.css'
import HomeComponent from '@/components/Home'
import ProjectComponent from '@/components/Project'
import AboutComponent from '@/components/About'
import SkillsComponent from '@/components/Skills'

const navLinkClass = (active: boolean) =>
  `text-sm font-medium transition-colors ${active ? 'text-primary' : 'hover:text-primary'}`

function App() {
  const [dark, setDark] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex justify-between items-center px-4 h-[70px]">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary size-8 rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined">code</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">Portfolio</h1>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/work" className={navLinkClass(location.pathname === '/work')}>Projects</Link>
            <Link to="/skills" className={navLinkClass(location.pathname === '/skills')}>Skills</Link>
            <Link to="/about" className={navLinkClass(location.pathname === '/about')}>About</Link>
            {/* <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
              Hire Me
            </button> */}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <Routes>
          <Route path="/" element={<HomeComponent />} />
          <Route path="/work" element={<ProjectComponent />} />
          <Route path="/about" element={<AboutComponent />} />
          <Route path="/skills" element={<SkillsComponent />} />
        </Routes>

      {/* Bottom Navigation Bar (Mobile) */}
      <div className="md:hidden sticky bottom-0 w-full border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark/95 backdrop-blur-md px-4 pb-6 pt-2 z-50">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Link to="/" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/' ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: location.pathname === '/' ? "'FILL' 1" : undefined }}>home</span>
            <span className="text-[10px] font-bold">Home</span>
          </Link>
          <Link to="/work" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/work' ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: location.pathname === '/work' ? "'FILL' 1" : undefined }}>work</span>
            <span className="text-[10px] font-medium">Work</span>
          </Link>
          <Link to="/skills" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/skills' ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>
            <span className="material-symbols-outlined"  style={{ fontVariationSettings: location.pathname === '/skills' ? "'FILL' 1" : undefined }}>bar_chart</span>
            <span className="text-[10px] font-medium">Skills</span>
          </Link>
          <Link to="/about" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/about' ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: location.pathname === '/about' ? "'FILL' 1" : undefined }}>person</span>
            <span className="text-[10px] font-medium">About</span>
          </Link>
        </div>
      </div>

      {/* Floating Theme Toggle */}
      <div className="fixed right-6 bottom-24 md:bottom-10">
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="material-symbols-outlined">{dark ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>
    </div>
  )
}

export default App
