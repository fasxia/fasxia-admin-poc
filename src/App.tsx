import { Logo } from './assets/logo'

function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-(--header-height) max-w-6xl items-center gap-3 px-6 sm:px-8">
          <Logo aria-hidden="true" className="shrink-0 text-sidebar-primary" />
          <span className="text-base font-semibold">FASXIA Admin PoC</span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16">
        <h1 className="max-w-2xl text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
          새로운 어드민을 설계할 공간입니다.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          화면 구상을 바탕으로 이곳에서 디자인 PoC를 시작합니다.
        </p>
      </main>
    </div>
  )
}

export default App
