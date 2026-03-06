import { motion } from 'framer-motion'

const cases = [
  {
    industry: 'Логистика',
    size: '200–400 курьеров',
    metric: 'Онбординг с 20 до 5 дней',
    quote:
      '«Новые курьеры сами находят ответы в боте. Руководителям не нужно повторять базовые вещи по 10 раз.»',
  },
  {
    industry: 'Франшизы',
    size: '50+ франчайзи',
    metric: 'Сокращение ошибок по регламенту на 60%',
    quote:
      '«Франчайзи в регионах всегда видят актуальные инструкции. Больше нет устаревших PDF в чатах.»',
  },
  {
    industry: 'Ритейл',
    size: '150–300 сотрудников',
    metric: '-30% нагрузки на линейных менеджеров',
    quote:
      '«Менеджеры освободили по 1–2 часа в день. Вопросы по сменам и процедурам закрывает бот.»',
  },
]

function SocialProofSection() {
  return (
    <div className="py-10">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Кому подходит
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Кто уже решает проблему с UQsoft
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cases.map((c, idx) => (
          <motion.div
            key={c.industry}
            className="glass flex flex-col rounded-2xl border border-white/10 p-4 text-[13px] text-slate-200 shadow-soft"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
          >
            <div className="mb-2 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-white">{c.industry}</span>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                {c.size}
              </span>
            </div>
            <p className="mb-2 text-[12px] text-emerald-300">{c.metric}</p>
            <p className="text-[12px] text-slate-300">{c.quote}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default SocialProofSection

