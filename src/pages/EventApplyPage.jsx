import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageTitleHero from '../components/PageTitleHero'
import { events } from '../utils/siteData'

export default function EventApplyPage() {
  const { eventId } = useParams()
  const event = events.find((item) => item.id === eventId)

  if (!event) {
    return (
      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 dark:border-white/10 dark:bg-zinc-900/75 sm:p-8">
        <h1 className="font-heading text-3xl text-slate-900 dark:text-white">Başvuru sayfası bulunamadı</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Etkinlik bilgisi değişmiş olabilir.</p>
        <Link to="/etkinlikler" className="mt-4 inline-flex text-cyan-700 hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100">
          Etkinliklere dön
        </Link>
      </section>
    )
  }

  if (!event.requiresApplication) {
    return (
      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 dark:border-white/10 dark:bg-zinc-900/75 sm:p-8">
        <h1 className="font-heading text-3xl text-slate-900 dark:text-white">Bu etkinlikte başvuru alınmıyor</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{event.status === 'closed' ? 'Etkinlik tamamlandı.' : 'Etkinlik herkese açık; katılmak için başvuru gerekmiyor.'}</p>
        <Link
          to={`/etkinlikler/${event.id}`}
          className="mt-4 inline-flex text-cyan-700 hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100"
        >
          Etkinlik detayına dön
        </Link>
      </section>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div>
        <Link
          to={`/etkinlikler/${event.id}`}
          className="inline-flex items-center gap-2 text-sm text-cyan-700 hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100"
        >
          <ArrowLeft size={16} />
          Etkinlik detayına dön
        </Link>
      </div>

      <PageTitleHero title="Etkinlik Başvurusu" />

      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 dark:border-white/10 dark:bg-zinc-900/75 sm:p-8">
        <h2 className="font-heading text-2xl text-slate-900 dark:text-white sm:text-3xl">{event.title}</h2>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
          Son başvuru tarihi: {event.applicationDeadline || 'Etkinlik duyurusundaki tarihe bakınız'}
        </p>
        {event.applicationNote ? (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{event.applicationNote}</p>
        ) : null}
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 dark:border-white/10 dark:bg-zinc-900/65">
        <h2 className="font-heading text-2xl text-slate-900 dark:text-white">Nasıl başvurulur?</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Adınızı ve etkinliğin adını yazarak{' '}
          <a href="mailto:eturogoyato@gmail.com" className="text-cyan-700 underline hover:text-cyan-800 dark:text-cyan-200 dark:hover:text-cyan-100">
            eturogoyato@gmail.com
          </a>{' '}
          adresine başvurabilirsiniz.
        </p>
      </section>
    </motion.section>
  )
}
