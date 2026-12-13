import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error
    void info
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', padding: 'var(--gutter)' }}>
          <p className="mono">Archive interruption · MLT-0000</p>
          <h1 style={{ marginTop: '2rem', fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
            The catalogue could not be opened.
          </h1>
          <button type="button" onClick={() => window.location.reload()}>
            Try reopening
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
