import { NavLink, Outlet } from 'react-router-dom'
import { arduinoWeeks } from '../../utils/arduinoTraining'

const links = [
  { to: '/arduino', label: 'Program', end: true },
  ...arduinoWeeks.map(({ week }) => ({ to: `/arduino/hafta/${week}`, label: `${week}. hafta` })),
  { to: '/arduino/malzemeler', label: 'Malzemeler' },
]

// The training's pages under one small bar that leads from one to another.
export default function ArduinoPages() {
  return (
    <>
      <nav aria-label="Arduino Eğitimi sayfaları" className="mb-6 flex justify-center">
        <div className="flex flex-wrap justify-center rounded-2xl border border-slate-300/80 bg-white/95 p-1 dark:border-teal-300/15 dark:bg-[#0f1d1f]/95 sm:gap-1 sm:rounded-full">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'whitespace-nowrap rounded-full px-1 py-1.5 text-[0.68rem] transition min-[380px]:px-1.5 min-[380px]:text-[0.72rem] min-[420px]:px-2 sm:px-3.5 sm:text-sm',
                  isActive
                    ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-teal-950'
                    : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-300 dark:hover:bg-teal-400/10 dark:hover:text-teal-200',
                ].join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
      <Outlet />
    </>
  )
}
