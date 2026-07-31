function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#05070d]">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:56px_56px] animate-grid-fade" />

      <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-cyan-500/20 blur-[120px] animate-aurora" />
      <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-emerald-500/15 blur-[120px] animate-aurora [animation-delay:-8s]" />
      <div className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-500/10 blur-[130px] animate-aurora [animation-delay:-14s]" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05070d]" />
    </div>
  )
}

export default Background
