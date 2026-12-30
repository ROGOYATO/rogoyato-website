// How an item of the main menu looks.
export const navItemClass = (active) =>
  [
    'rounded-full px-3 py-2 transition',
    active
      ? 'bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-100'
      : 'text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
  ].join(' ')
