import { motion } from 'framer-motion'

const steps = [
  {
    title: '📤 Загрузите документы',
    text: 'Отправьте PDF, Word, PowerPoint файлы прямо в Telegram-бот. Займёт 5 минут.',
  },
  {
    title: '👥 Назначьте роли',
    text: 'Укажите кто из сотрудников видит какие документы. Склад — только склад, менеджеры — только менеджмент.',
  },
  {
    title: '🚀 Сотрудники получают ответы',
    text: 'Любой сотрудник пишет вопрос в Telegram и получает точный ответ за секунды. 24/7.',
  },
]

function HowItWorksSection() {
  return (
    <div className="py-10">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Как это работает
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Как это работает: 3 шага
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, idx) => (
          <motion.div
            key={step.title}
            className="glass relative flex flex-col gap-2 rounded-2xl border border-white/10 p-4 text-[13px] text-slate-200 shadow-soft"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <span className="absolute -top-3 left-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent-blue text-[11px] font-semibold text-white">
              {idx + 1}
            </span>
            <p className="pt-2 text-sm font-semibold text-white">
              {step.title}
            </p>
            <p className="text-[13px] text-slate-300">{step.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default HowItWorksSection

