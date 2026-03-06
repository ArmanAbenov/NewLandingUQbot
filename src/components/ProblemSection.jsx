import { motion } from 'framer-motion'

const items = [
  {
    icon: '📁',
    text: '«Инструкции разбросаны по 10 чатам и никто не знает, какая актуальная»',
  },
  {
    icon: '🕐',
    text: '«Онбординг нового сотрудника занимает 2–3 недели вместо 2–3 дней»',
  },
  {
    icon: '😤',
    text: '«Старший менеджер 30% времени отвечает на одни и те же вопросы»',
  },
  {
    icon: '🔓',
    text: '«Конфиденциальные данные видят те, кому не положено»',
  },
]

function ProblemSection() {
  return (
    <div className="space-y-6 py-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Узнаёте себя?
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Информационный хаос убивает вашу операционку
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, idx) => (
          <motion.div
            key={item.text}
            className="glass group flex h-full flex-col justify-between rounded-2xl border border-white/10 p-4 text-sm leading-relaxed text-slate-200 shadow-soft transition hover:border-accent-blue/40 hover:bg-slate-900/95"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <div className="mb-2 flex items-center gap-2 text-base">
              <span className="text-lg">{item.icon}</span>
            </div>
            <p className="text-[13px] text-slate-200">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ProblemSection

