function Status() {
  return (
    <div className="status">
      9:41
      <svg width="47" height="12" fill="currentColor" viewBox="0 0 47 12">
        <path d="M0 10V7h2v3zm4 0V5h2v5zm4 0V3h2v7zm4 0V1h2v9zm5-5q6-6 12 0l-6 6zM32 2h13v8H32zm14 2h1v4h-1z" />
      </svg>
    </div>
  )
}

export default function Phone({ id, ref, children }) {
  return (
    <div className="phone" id={id} ref={ref} aria-hidden="true">
      <div className="glass">
        <Status />
        {children}
      </div>
    </div>
  )
}
