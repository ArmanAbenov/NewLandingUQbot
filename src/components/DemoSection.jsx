import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ThumbsDown, ThumbsUp } from 'lucide-react'

const questions = [
  {
    label: 'Какой порядок оформления возврата?',
    answer:
      'Согласно регламенту отдела логистики (раздел 4.2), для оформления возврата необходимо: 1) Проверить срок возврата (до 14 дней); 2) Заполнить форму F-12 в CRM; 3) Сообщить клиенту о сроках перевода средств. Полный регламент: «Регламент возвратов v3.1», стр. 7–9.',
  },
  {
    label: 'Как зарегистрировать нового франчайзи?',
    answer:
      'Процесс регистрации франчайзи описан в документе «Franchise_guide_kz_ru.pdf», раздел 2. Шаги: 1) Проверить пакет документов; 2) Заполнить форму FR-01; 3) Создать карточку в Bitrix24; 4) Назначить ответственного менеджера. Могу отправить вам чек-лист в виде списка задач.',
  },
  {
    label: 'Какие KPI у курьеров в этом месяце?',
    answer:
      'В этом месяце действуют KPI согласно документу «KPI_couriers_2026_Q1.xlsx»: 1) SLA по доставке — 96%; 2) Среднее время доставки по городу — до 55 минут; 3) NPS клиента — не ниже 70; 4) Не более 1 утерянной посылки на 2000 доставок.',
  },
  {
    label: 'Что делать если клиент отказывается от посылки?',
    answer:
      'См. «Инструкция по отказам», раздел 3: 1) Зафиксировать отказ в системе как «Отказ клиента»; 2) Вернуть посылку на склад в течение 24 часов; 3) Оформить акт возврата формы V-03; 4) Уведомить аккаунт-менеджера. Нажмите «/return_protocol», чтобы получить шаблон.',
  },
]

function DemoSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [rendered, setRendered] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const activeAnswer = useMemo(
    () => questions[activeIndex]?.answer ?? '',
    [activeIndex],
  )

  useEffect(() => {
    if (!activeAnswer) return
    setIsTyping(true)
    setRendered('')

    let current = 0
    const interval = setInterval(() => {
      current += 2
      setRendered(activeAnswer.slice(0, current))
      if (current >= activeAnswer.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, 18)

    return () => clearInterval(interval)
  }, [activeAnswer])

  return (
    <div className="py-10">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
            Увидьте как это работает
          </p>
          <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
            Телеграм-бот, который отвечает за секунды
          </h2>
          <p className="mt-2 max-w-xl text-[13px] text-slate-300">
            Нажмите на один из типовых вопросов и посмотрите, как UQsoft
            возвращает точный ответ с отсылкой к вашим регламентам и
            документам.
          </p>
        </div>
        <div className="mt-3 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200">
          ⚡ Ответ за 3 секунды вместо 15 минут поиска
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
        <div className="space-y-2">
          {questions.map((q, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={q.label}
                onClick={() => setActiveIndex(idx)}
                className={`w-full rounded-xl border px-3 py-2 text-left text-[13px] transition ${
                  isActive
                    ? 'border-accent-blue bg-accent-blue/15 text-white'
                    : 'border-white/10 bg-slate-900/70 text-slate-200 hover:border-white/20 hover:bg-slate-900'
                }`}
              >
                {q.label}
              </button>
            )
          })}
        </div>

        <motion.div
          className="relative glass h-full rounded-3xl border border-white/10 p-4 shadow-soft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-3 flex items-center justify-between text-[11px] text-slate-300">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-blue text-[11px] font-semibold text-white">
                UQ
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-medium text-white">UQsoft</span>
                <span className="text-[10px] text-slate-400">
                  AI-бот · корпоративный помощник
                </span>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
              онлайн
            </span>
          </div>

          <div className="space-y-3 text-[11px] leading-relaxed">
            <div className="flex justify-end">
              <div className="max-w-[75%] rounded-2xl bg-accent-blue px-3 py-2 text-right text-[11px] text-white">
                {questions[activeIndex].label}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-[10px]">
                UQ
              </div>
              <div className="relative max-w-[80%] rounded-2xl bg-slate-900/85 px-3 py-2 text-[11px] text-slate-100">
                <span>{rendered}</span>
                {isTyping && (
                  <span className="ml-0.5 inline-block h-3 w-[1px] animate-pulse bg-slate-200" />
                )}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
              <span>AI-ответ по вашим регламентам и внутренним документам</span>
              <span>~3 секунды</span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2">
              <span className="text-[10px] text-slate-400">
                Насколько полезен был ответ?
              </span>
              <div className="flex gap-2">
                <button className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-200 hover:bg-emerald-500/20">
                  <ThumbsUp size={12} />
                  Нравится
                </button>
                <button className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-200 hover:bg-slate-900">
                  <ThumbsDown size={12} />
                  Улучшить
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DemoSection

