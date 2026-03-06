import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function FinalCtaSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-accent-blue/40 bg-gradient-to-br from-accent-blue/30 via-slate-900 to-accent-green/20 p-6 text-center text-slate-100 shadow-soft">
      <motion.div
        className="relative space-y-4"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="text-balance text-xl font-semibold text-white sm:text-2xl">
          Попробуйте бесплатно — за 14 дней вы увидите результат
        </h2>
        <p className="text-[13px] text-slate-100">
          Или вернём деньги без вопросов.
        </p>

        <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
          <a
            href="https://t.me/uqsoft_bot"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white shadow-soft transition hover:bg-slate-900"
          >
            Открыть UQsoft в Telegram
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="mt-3 space-y-1 text-[12px] text-slate-100">
          <p>📞 +7 705 141 5010</p>
          <p>✉️ armawka5010@gmail.com</p>
          <p>💬 @KbtsJm</p>
        </div>
      </motion.div>
    </div>
  )
}

export default FinalCtaSection

