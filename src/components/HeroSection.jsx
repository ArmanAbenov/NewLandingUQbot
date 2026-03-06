import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react'

const badgeItems = [
  '⚡ Внедрение за 1 день',
  '🔒 Ролевая изоляция данных',
  '📱 Работает в Telegram',
]

function HeroSection({ onScrollToDemo }) {
  return (
    <div className="relative flex flex-col gap-10 pb-12 pt-4 md:flex-row md:items-center md:justify-between md:gap-14">
      <div className="relative z-10 max-w-xl space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200 shadow-soft">
          <Zap size={14} className="text-emerald-300" />
          <span>AI-база знаний для CIS-компаний</span>
        </div>

        <motion.h1
          className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Ваш корпоративный Google — прямо в Telegram
        </motion.h1>

        <motion.p
          className="text-balance text-sm leading-relaxed text-slate-300 sm:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          AI-бот, который отвечает на вопросы сотрудников по вашим документам.
          Внедрение за 1 день. Без IT-отдела, без сложных интерфейсов — всё в
          привычном Telegram.
        </motion.p>

        <motion.div
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <a
            href="https://t.me/uqsoft_bot"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-blue px-6 py-2.5 text-xs font-semibold text-white shadow-soft transition hover:bg-accent-blue/90"
          >
            Попробовать бесплатно 14 дней
            <ArrowRight size={14} />
          </a>

          <button
            onClick={onScrollToDemo}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-slate-900/60 px-5 py-2.5 text-xs font-medium text-slate-100 transition hover:border-white/35 hover:bg-slate-900"
          >
            Смотреть демо
          </button>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2 pt-3 text-[11px] text-slate-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          {badgeItems.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-slate-900/50 px-3 py-1"
            >
              {item}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-3 flex items-center gap-3 text-[11px] text-slate-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1">
            <ShieldCheck size={14} className="text-emerald-300" />
            <span>Данные разделены по ролям и отделам</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative mt-4 w-full max-w-md md:mt-0 md:max-w-sm"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }}
      >
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent-blue/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-accent-green/20 blur-3xl" />

        <div className="glass relative rounded-3xl border border-white/10 p-4 shadow-soft">
          <div className="mb-3 flex items-center justify-between text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Онлайн
            </span>
            <span className="text-slate-500">UQsoft · Telegram-бот</span>
          </div>

          <div className="space-y-3 text-[11px] leading-relaxed">
            <div className="flex justify-end">
              <div className="max-w-[75%] rounded-2xl bg-accent-blue px-3 py-2 text-right text-[11px] text-white">
                Какой порядок оформления возврата для клиента в Алматы?
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-[11px]">
                UQ
              </div>
              <div className="max-w-[80%] rounded-2xl bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100">
                Согласно регламенту логистики (раздел 4.2), возврат оформляется
                в течение 14 дней через Telegram-бота. Я могу показать готовый
                шаблон сообщения для клиента и ссылку на нужный документ.
              </div>
            </div>
            <div className="mt-3 text-[10px] text-emerald-300">
              ⚡ Ответ за 10 секунд вместо 15 минут поиска
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HeroSection

