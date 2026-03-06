import { motion } from 'framer-motion'

const features = [
  {
    icon: '🤖',
    title: 'AI-ответы на человеческом языке',
    text: 'Не просто поиск файлов, а конкретные ответы по вашим документам, понятные сотрудникам.',
  },
  {
    icon: '🔒',
    title: 'Жёсткая изоляция по ролям',
    text: 'Склад видит только склад, курьер — только своё. Архитектурная защита, а не доверие на словах.',
  },
  {
    icon: '⚡',
    title: 'Hot Reload — обновление за 30 секунд',
    text: 'Загрузили файл — AI уже знает новую версию. Без перезапуска и ручных обновлений.',
  },
  {
    icon: '📱',
    title: 'Telegram-native',
    text: 'Работает там, где уже работают ваши люди. Никаких новых приложений и логинов.',
  },
  {
    icon: '🛠',
    title: 'Без IT-отдела',
    text: 'Управление прямо из Telegram. Ни строчки кода, ни одного программиста.',
  },
  {
    icon: '🌍',
    title: 'Мультиязычность',
    text: 'Казахский, русский, английский, китайский — бот понимает команды на нескольких языках.',
  },
]

function FeaturesSection() {
  return (
    <div className="py-10">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Возможности
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Всё что нужно для порядка
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {features.map((f, idx) => (
          <motion.div
            key={f.title}
            className="group glass flex flex-col rounded-2xl border border-white/10 p-4 text-[13px] text-slate-200 shadow-soft transition hover:-translate-y-1 hover:border-accent-blue/40 hover:bg-slate-900/95"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="text-lg">{f.icon}</span>
              <p className="text-sm font-semibold text-white">{f.title}</p>
            </div>
            <p className="text-[13px] text-slate-300">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default FeaturesSection

