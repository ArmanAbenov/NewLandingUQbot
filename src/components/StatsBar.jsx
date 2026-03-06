import { motion } from 'framer-motion'

const stats = [
  {
    label: 'среднее время ответа бота',
    value: '10 секунд',
  },
  {
    label: 'точность ответов',
    value: '85%+',
  },
  {
    label: 'среднее время внедрения',
    value: '1 день',
  },
  {
    label: 'дешевле аналогов',
    value: '3–10x',
  },
]

function StatsBar() {
  return (
    <div className="my-6 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-[11px] text-slate-200 shadow-soft sm:px-6 sm:py-4">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div
            key={s.label}
            className="flex flex-col gap-0.5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <span className="text-xs font-semibold text-white sm:text-sm">
              {s.value}
            </span>
            <span className="text-[10px] text-slate-400">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default StatsBar

