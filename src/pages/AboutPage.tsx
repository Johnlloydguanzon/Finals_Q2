export default function AboutPage() {
  return (
    <div className="surface">
      <h2>About This App</h2>
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
        This is a full-stack Todo Management System built as the Finals_Q2 capstone project.
      </p>
      <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem', lineHeight: 2, color: 'var(--text-muted)' }}>
        <li>⚛️ React 18 + TypeScript + Vite</li>
        <li>🔀 React Router v6 (client-side routing)</li>
        <li>🌐 Context API for global state (TodoContext + ThemeContext)</li>
        <li>📋 react-hook-form for performant form handling</li>
        <li>🎨 3 themes: Light, Dark, Ocean</li>
        <li>🔗 Connected to .NET Core Web API (Finals_Q1)</li>
      </ul>
    </div>
  )
}
