import { useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

function useAnimatedNumber(value) {
  const motionValue = useMotionValue(0)
  const [display, setDisplay] = useState(0)
  const rounded = useTransform(motionValue, (v) => Math.round(v))

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.6,
      ease: 'easeOut',
    })
    const unsubscribe = rounded.on('change', (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsubscribe()
    }
  }, [value, motionValue, rounded])

  return display
}

function calculateRoi({ employees, questionsPerDay, hourlyRate }) {
  const managersRatio = 0.2
  const daysPerMonth = 22
  const minutesPerQuestion = 15

  const managers = employees * managersRatio
  const minutesLostPerDay = questionsPerDay * minutesPerQuestion * managers
  const hoursLostPerWeek = (minutesLostPerDay * 5) / 60
  const hoursLostPerMonth = (minutesLostPerDay * daysPerMonth) / 60
  const monthlyCost = hoursLostPerMonth * hourlyRate

  const uqsoftPrice = 150
  const saving = monthlyCost - uqsoftPrice
  const roiPercent = monthlyCost
    ? Math.round(((monthlyCost - uqsoftPrice) / uqsoftPrice) * 100)
    : 0

  return {
    hoursLostPerWeek,
    monthlyCost,
    saving: Math.max(0, saving),
    roiPercent: Math.max(0, roiPercent),
    uqsoftPrice,
  }
}

function RoiSection() {
  const [employees, setEmployees] = useState(100)
  const [questionsPerDay, setQuestionsPerDay] = useState(20)
  const [hourlyRate, setHourlyRate] = useState(8)

  const {
    hoursLostPerWeek,
    monthlyCost,
    saving,
    roiPercent,
    uqsoftPrice,
  } = calculateRoi({ employees, questionsPerDay, hourlyRate })

  const hoursWeekDisplay = useAnimatedNumber(hoursLostPerWeek)
  const monthlyCostDisplay = useAnimatedNumber(monthlyCost)
  const savingDisplay = useAnimatedNumber(saving)
  const roiDisplay = useAnimatedNumber(roiPercent)

  return (
    <div className="py-10">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
          Экономика
        </p>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Посчитайте вашу выгоду
        </h2>
        <p className="max-w-xl text-[13px] text-slate-300">
          Живой калькулятор показывает, сколько времени и денег съедают
          однотипные вопросы к старшим сотрудникам.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
        <div className="glass rounded-2xl border border-white/10 p-4 text-[13px] text-slate-200 shadow-soft">
          <div className="space-y-4">
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label className="text-slate-300">
                  Количество сотрудников: {employees}
                </label>
              </div>
              <input
                type="range"
                min={10}
                max={500}
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full accent-accent-blue"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label className="text-slate-300">
                  Кол-во вопросов к старшим в день: {questionsPerDay}
                </label>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={questionsPerDay}
                onChange={(e) => setQuestionsPerDay(Number(e.target.value))}
                className="w-full accent-accent-green"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label className="text-slate-300">
                  Средняя зарплата менеджера ($/час)
                </label>
              </div>
              <input
                type="number"
                min={3}
                max={40}
                value={hourlyRate}
                onChange={(e) =>
                  setHourlyRate(Math.max(1, Number(e.target.value) || 0))
                }
                className="w-full rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1.5 text-[13px] text-white outline-none ring-accent-blue/40 focus:border-accent-blue focus:ring-1"
              />
            </div>

            <p className="mt-1 text-[11px] text-slate-400">
              Мы считаем, что около 20% сотрудников — это старшие специалисты и
              менеджеры, к которым летят вопросы.
            </p>
          </div>
        </div>

        <div className="glass flex flex-col gap-3 rounded-2xl border border-white/10 p-4 text-[13px] text-slate-200 shadow-soft">
          <motion.div
            className="rounded-2xl bg-slate-900/70 p-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
              Потери сейчас
            </p>
            <p className="mt-1 text-sm text-white">
              ⏱ Время теряется в неделю:{' '}
              <span className="font-semibold text-emerald-300">
                {hoursWeekDisplay} часов
              </span>
            </p>
            <p className="mt-1 text-sm text-white">
              💸 Стоимость этих потерь в месяц:{' '}
              <span className="font-semibold text-rose-300">
                ${monthlyCostDisplay.toLocaleString('en-US')}
              </span>
            </p>
          </motion.div>

          <motion.div
            className="rounded-2xl bg-slate-900/70 p-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
              С UQsoft
            </p>
            <p className="mt-1 text-sm text-white">
              🚀 Экономия с UQsoft в месяц:{' '}
              <span className="font-semibold text-emerald-300">
                ${savingDisplay.toLocaleString('en-US')}
              </span>
            </p>
            <p className="mt-1 text-sm text-white">
              📈 ROI за первый месяц:{' '}
              <span className="font-semibold text-accent-blue">
                {roiDisplay}%
              </span>
            </p>
          </motion.div>

          <div className="mt-1 rounded-2xl border border-dashed border-white/15 bg-slate-900/60 p-3 text-[12px] text-slate-200">
            <p>
              UQsoft стоит от{' '}
              <span className="font-semibold text-white">
                ${uqsoftPrice}/мес
              </span>
              . Ваша экономия:{' '}
              <span className="font-semibold text-emerald-300">
                ${savingDisplay.toLocaleString('en-US')}/мес
              </span>
              .
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Реальные цифры зависят от вашей структуры и количества уровней
              менеджмента — мы помогаем посчитать их на пилоте.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoiSection

