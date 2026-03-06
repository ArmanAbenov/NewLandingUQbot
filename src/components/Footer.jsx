function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-5 text-[11px] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-green text-xs font-semibold text-white">
            UQ
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold text-white">UQsoft</span>
            <span className="text-[10px] text-slate-400">
              Коллективный интеллект для вашей операционки
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
          <button className="text-slate-300 hover:text-white">
            О продукте
          </button>
          <button className="text-slate-300 hover:text-white">Цены</button>
          <button className="text-slate-300 hover:text-white">Контакты</button>
        </div>

        <div className="flex flex-col gap-1 text-[10px] text-slate-400">
          <span>Контакты: 87051415010 · armawka5010@gmail.com · @KbtsJm</span>
          <span>Telegram-бот: @uqsoft_bot</span>
          <span>© 2026 UQsoft. Все права защищены.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer

