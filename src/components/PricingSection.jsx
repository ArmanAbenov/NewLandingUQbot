import { motion } from 'framer-motion'

const plans = [
  {
    name: 'BASIC',
    price: '$150/мес',
    subtitle: 'До 50 сотрудников',
    features: [
      'Неограниченные вопросы',
      'До 5 отделов',
      'AI-поиск по документам',
      'Поддержка в Telegram',
    ],
    cta: 'Начать бесплатно',
    popular: false,
  },
  {
    name: 'PRO',
    price: '$400/мес',
    subtitle: 'До 300 сотрудников',
    features: [
      'Всё из Basic +',
      'До 15 отделов',
      'Аналитика и дашборд',
      'Экспорт логов в Excel',
      'Приоритетная поддержка',
    ],
    cta: 'Начать бесплатно',
    popular: true,
  },
  {
    name: 'ENTERPRISE',
    price: 'По запросу',
    subtitle: 'От 300 сотрудников',
    features: [
      'Кастомные интеграции',
      'Выделенный сервер',
      'SLA 99.9%',
    ],
    cta: 'Связаться с нами',
    popular: false,
  },
]

function PricingSection() {
  return (
    <div className="py-10">
      <div className="mb-6 space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Цены
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Прозрачные цены
        </h2>
        <p className="mt-2 text-[13px] text-slate-300">
          Один бот — для всей компании. Платите за реальную полезность, а не за
          количество лицензий.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan, idx) => (
          <motion.div
            key={plan.name}
            className={`glass flex flex-col rounded-2xl border p-4 text-[13px] shadow-soft transition hover:-translate-y-1 ${
              plan.popular
                ? 'border-accent-blue/70 bg-slate-900/95'
                : 'border-white/10 bg-slate-900/80'
            }`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
          >
            {plan.popular && (
              <div className="mb-2 inline-flex self-center rounded-full bg-accent-blue/20 px-3 py-0.5 text-[11px] font-medium text-accent-blue">
                Популярный
              </div>
            )}
            <div className="mb-3 text-center">
              <p className="text-xs font-semibold text-slate-300">
                {plan.name}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                {plan.price}
              </p>
              <p className="mt-1 text-[12px] text-slate-400">
                {plan.subtitle}
              </p>
            </div>

            <ul className="mb-4 flex-1 space-y-1.5 text-[12px] text-slate-200">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-1.5">
                  <span className="mt-[2px] text-emerald-300">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <button
              className={`mt-auto w-full rounded-full px-3 py-2 text-xs font-semibold transition ${
                plan.popular
                  ? 'bg-accent-blue text-white hover:bg-accent-blue/90'
                  : 'border border-white/20 bg-slate-900 text-slate-100 hover:border-accent-blue/60'
              }`}
            >
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-center text-[11px] text-slate-300">
        ✅ Бесплатный пилот 14 дней • Гарантия возврата денег • Без привязки
        карты
      </p>
    </div>
  )
}

export default PricingSection

