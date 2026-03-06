import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Нужен ли программист для внедрения?',
    a: 'Нет. Вы управляете всем через Telegram: загружаете документы, назначаете роли и отделы, настраиваете доступ. Мы даём готовый сценарий запуска под вашу компанию.',
  },
  {
    q: 'Как защищены мои документы?',
    a: 'Ваши данные хранятся на изолированном сервере, с ролевой моделью доступа и отдельными пространствами для отделов. Доступ сотрудников ограничивается на уровне архитектуры, а не «договорённостей».',
  },
  {
    q: 'Что если у меня нет IT-отдела?',
    a: 'Именно для таких компаний мы и создали UQsoft. Настройку можно сделать силами операционного директора или руководителя отдела — без кода и интеграций.',
  },
  {
    q: 'Сколько времени занимает настройка?',
    a: 'В среднем 1–2 часа: загрузите документы, назначьте роли и отделы — готово. Дальше мы вместе доводим сценарии до идеала по результатам пилота.',
  },
  {
    q: 'Поддерживает ли бот казахский язык?',
    a: 'Да, полностью. Бот поддерживает казахский, русский, английский и китайский языки и может отвечать на том языке, на котором пишет сотрудник.',
  },
]

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="py-10">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          FAQ
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Частые вопросы
        </h2>
      </div>

      <div className="space-y-2">
        {faqs.map((item, idx) => {
          const isOpen = idx === openIndex
          return (
            <motion.div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 text-[13px] text-slate-200"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <span className="text-[13px] font-medium text-white">
                  {item.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-slate-400 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {isOpen && (
                  <div className="border-t border-white/10 px-4 py-3 text-[13px] text-slate-300">
                    {item.a}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default FAQSection

