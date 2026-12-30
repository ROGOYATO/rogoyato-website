import { Mail, Moon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import ArduinoMenu from './components/ArduinoMenu'
import InteractivePattern from './components/InteractivePattern'
import useTheme from './hooks/useTheme'
import { navItemClass } from './utils/navItemClass'

const navLinks = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/etkinlikler', label: 'Etkinlikler' },
  { to: '/ekip', label: 'Ekibimiz' },
  { to: '/basarilar', label: 'Başarılar' },
  { menu: ArduinoMenu, to: '/arduino' },
  { to: '/arduino/simulator', label: 'Simülatör' },
  { to: '/yarisma/cizgi-izleyen-robot', label: 'Robot Yarışması' },
]

function App() {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  // The training pages have their own backdrop; the simulator also takes the
  // whole width.
  const inArduino = pathname === '/arduino' || pathname.startsWith('/arduino/')
  const inSimulator = pathname === '/arduino/simulator'

  useEffect(() => {
    if (inArduino) window.scrollTo(0, 0)
  }, [inArduino, pathname])

  return (
    <div className={`relative flex min-h-screen flex-col overflow-hidden text-slate-800 dark:text-slate-100 ${inArduino ? 'arduino-board' : ''}`}>
      {inArduino ? null : <InteractivePattern />}

      <header className="sticky top-0 z-30 border-b print:hidden border-slate-200/90 bg-white/85 backdrop-blur-xl dark:border-cyan-500/20 dark:bg-zinc-950/80">
        <div className="mx-auto flex w-full max-w-6xl justify-center px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-[0.95rem]">
            {navLinks.map((item) =>
              item.menu ? (
                <item.menu key={item.to} />
              ) : (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => navItemClass(isActive)}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      </header>

      {/* No z-index over the training pages: the simulator's dialogs have to
          cover the header. */}
      <main className={`w-full flex-1 ${inSimulator ? 'px-3 py-3 sm:px-4' : 'mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8'} ${inArduino ? '' : 'relative z-10'}`}>
        <Outlet />
      </main>

      <button
        type="button"
        onClick={toggleTheme}
        className="fixed bottom-4 right-4 z-40 inline-flex print:hidden items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-2 text-slate-700 shadow-xs transition hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100 dark:hover:bg-zinc-800"
        aria-label="Tema değiştir"
        title="Tema değiştir"
      >
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        <span className="hidden sm:inline">{theme === 'dark' ? 'Açık' : 'Koyu'}</span>
      </button>

      <footer className="relative z-10 border-t print:hidden border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-zinc-950/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1.5">
            <p className="font-medium">ROGOYATO • TOBB ETÜ Robotik ve Gömülü Yazılım Topluluğu</p>
            <a
              href="mailto:eturogoyato@gmail.com"
              className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400 w-fit"
            >
              <Mail size={14} />
              eturogoyato@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <a
              href="https://www.instagram.com/eturogoyato/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/75 px-3 py-1.5 text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-zinc-900/70 dark:text-slate-100 dark:hover:bg-zinc-800"
            >
              <FaInstagram size={15} />
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/robotik-ve-g%C3%B6m%C3%BCl%C3%BC-yaz%C4%B1l%C4%B1m-toplulu%C4%9Fu/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/75 px-3 py-1.5 text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-zinc-900/70 dark:text-slate-100 dark:hover:bg-zinc-800"
            >
              <FaLinkedinIn size={15} />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
