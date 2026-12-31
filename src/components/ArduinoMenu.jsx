import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { arduinoWeeks } from '../utils/arduinoTraining'
import { navItemClass } from '../utils/navItemClass'

const itemClass = ({ isActive }) =>
  [
    'block rounded-lg px-3 py-2 transition',
    isActive
      ? 'bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-100'
      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white',
  ].join(' ')

// "Arduino Eğitimi" in the main menu leads to the programme. For a mouse
// the training's pages also show in a list under it; everyone else has the
// bar on the pages themselves (ArduinoPages.jsx).
export default function ArduinoMenu() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const active = (pathname === '/arduino' || pathname.startsWith('/arduino/')) && pathname !== '/arduino/simulator'
  const close = () => setOpen(false)

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && close()}
    >
      <Link to="/arduino" onClick={close} aria-current={active ? 'page' : undefined} className={`block ${navItemClass(active)}`}>
        Arduino Eğitimi
      </Link>
      {open ? (
        <div className="absolute left-1/2 top-full z-40 w-80 -translate-x-1/2 pt-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-2 text-left text-sm shadow-xl dark:border-white/10 dark:bg-zinc-900">
            <NavLink to="/arduino" end onClick={close} className={itemClass}>
              Program
            </NavLink>
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Haftalar</p>
            <ul>
              {arduinoWeeks.map((week) => (
                <li key={week.week}>
                  <NavLink to={`/arduino/hafta/${week.week}`} onClick={close} className={itemClass}>
                    <span className="font-semibold">{week.week}. hafta</span>
                    <span className="block text-xs opacity-80">{week.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-1 border-t border-slate-200 pt-1 dark:border-white/10">
              <NavLink to="/arduino/malzemeler" onClick={close} className={itemClass}>
                Malzemeler
              </NavLink>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
