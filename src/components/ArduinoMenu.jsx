import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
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

// "Arduino Eğitimi" in the main menu leads to the programme. The training's
// pages are in a list under it, opened by hovering with a mouse, or with the
// arrow beside it by a tap or from the keyboard.
export default function ArduinoMenu() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const listId = useId()
  const active = (pathname === '/arduino' || pathname.startsWith('/arduino/')) && pathname !== '/arduino/simulator'

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      root.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    // On phones the list spans the header; on wider screens it hangs under
    // the item itself.
    <div
      ref={root}
      className="sm:relative"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <span className={`inline-flex items-center ${navItemClass(active)}`}>
        <Link to="/arduino" onClick={close} className="-my-2 -ml-3 py-2 pl-3">
          Arduino Eğitimi
        </Link>
        <button
          type="button"
          aria-label="Arduino Eğitimi sayfaları"
          aria-expanded={open}
          aria-controls={listId}
          // The mouse has opened it already by hovering.
          onClick={(event) => setOpen((was) => event.nativeEvent.pointerType === 'mouse' || !was)}
          className="-my-2 -mr-3 rounded-full py-2 pl-1.5 pr-3 -outline-offset-4"
        >
          <ChevronDown size={15} aria-hidden="true" className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
      </span>
      {open ? (
        <div id={listId} className="absolute inset-x-4 top-full z-40 pt-1 sm:inset-x-auto sm:left-1/2 sm:w-80 sm:-translate-x-1/2">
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
