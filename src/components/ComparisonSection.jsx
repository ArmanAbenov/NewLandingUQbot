import { useState } from 'react'
import { motion } from 'framer-motion'

const columns = [
  { key: 'uqsoft', label: 'UQsoft', type: 'primary' },
  { key: 'telegram', label: 'Telegram-чаты' },
  { key: 'notion', label: 'Notion/Confluence' },
  { key: 'bitrix', label: 'Bitrix24' },
]

const rows = [
  {
    label: 'AI-ответы по документам',
    values: { uqsoft: true, telegram: false, notion: 'частично', bitrix: false },
  },
  {
    label: 'Ролевая изоляция данных',
    values: { uqsoft: true, telegram: false, notion: 'сложно', bitrix: 'ограничено' },
  },
  {
    label: 'Telegram-native интерфейс',
    values: { uqsoft: true, telegram: true, notion: false, bitrix: 'частично' },
  },
  {
    label: 'Внедрение без IT',
    values: { uqsoft: true, telegram: true, notion: 'редко', bitrix: 'редко' },
  },
  {
    label: 'Обновление за секунды',
    values: { uqsoft: true, telegram: false, notion: 'зависит', bitrix: 'зависит' },
  },
  {
    label: 'Цена для МСБ',
    values: { uqsoft: 'оптимальна', telegram: 'скрытая стоимость времени', notion: 'средне', bitrix: 'дорого' },
  },
  {
    label: 'Поддержка казахского языка',
    values: { uqsoft: true, telegram: true, notion: 'ограничено', bitrix: 'ограничено' },
  },
]

const weaknesses = {
  telegram:
    'Telegram-чаты быстро превращаются в хаос: нет версий документов, нет поиска по регламентам, нет разграничения доступа.',
  notion:
    'Notion/Confluence — хорошие вики, но требуют отдельного интерфейса, дисциплины и часто — участия IT.',
  bitrix:
    'Bitrix24 — мощный комбайн, но сложный во внедрении и дорогой для команды, которая просто хочет быстрых ответов в Telegram.',
}

function renderValue(value) {
  if (value === true) return '✅'
  if (value === false) return '✖️'
  return value
}

function ComparisonSection() {
  const [highlighted, setHighlighted] = useState(null)

  return (
    <div className="py-10">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
            Альтернативы
          </p>
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            UQsoft vs привычные инструменты
          </h2>
          <p className="max-w-xl text-[13px] text-slate-300">
            Сравните, чем отличается AI-бот в Telegram от обычных чатов, wiki и
            тяжёлых CRM-систем.
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 text-[12px] text-slate-100 shadow-soft">
        <div className="grid grid-cols-[1.2fr_repeat(4,1fr)] border-b border-white/10 bg-slate-950/90 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
          <div>Критерий</div>
          {columns.map((c) => (
            <div
              key={c.key}
              className={`flex items-center justify-between gap-2 px-2 ${
                c.type === 'primary' ? 'text-accent-blue' : ''
              }`}
            >
              <span>{c.label}</span>
              {c.key !== 'uqsoft' && (
                <button
                  onClick={() =>
                    setHighlighted((prev) => (prev === c.key ? null : c.key))
                  }
                  className="rounded-full border border-white/10 bg-slate-900/80 px-2 py-0.5 text-[10px] text-slate-300 hover:border-accent-blue/50 hover:text-white"
                >
                  Слабое место
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="divide-y divide-white/10">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[1.2fr_repeat(4,1fr)] px-3 py-2 text-[11px]"
            >
              <div className="pr-2 text-slate-300">{row.label}</div>
              {columns.map((c) => {
                const dimOthers =
                  highlighted && c.key !== highlighted && c.key !== 'uqsoft'
                const isPrimary = c.key === 'uqsoft'
                const value = row.values[c.key]
                return (
                  <div
                    key={c.key}
                    className={`flex items-center justify-center px-2 text-center ${
                      dimOthers ? 'opacity-25' : ''
                    } ${isPrimary ? 'font-semibold text-emerald-300' : ''}`}
                  >
                    {renderValue(value)}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {highlighted && weaknesses[highlighted] && (
          <motion.div
            className="border-t border-accent-blue/40 bg-accent-blue/10 px-4 py-3 text-[11px] text-slate-100"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-[11px] text-slate-200">{weaknesses[highlighted]}</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ComparisonSection

