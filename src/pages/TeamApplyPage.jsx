import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTitleHero from '../components/PageTitleHero'

export default function TeamApplyPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div>
        <Link
          to="/ekip"
          className="inline-flex items-center gap-2 text-sm text-cyan-700 hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100"
        >
          <ArrowLeft size={16} />
          Ekibimiz sayfasına dön
        </Link>
      </div>

      <PageTitleHero title="Ekibe Başvuru" />

      <section className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 dark:border-white/10 dark:bg-zinc-900/65 sm:p-7">
        <h2 className="font-heading text-2xl text-slate-900 dark:text-white">Ekip başvuruları şu anda kapalı</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Sorularınız için{' '}
          <a href="mailto:eturogoyato@gmail.com" className="text-cyan-700 underline hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100">
            eturogoyato@gmail.com
          </a>{' '}
          adresine yazabilirsiniz.
        </p>
      </section>
    </motion.section>
  )
}
