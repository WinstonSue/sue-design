import type { ReactNode } from 'react'
import { Component } from 'react'

interface State {
  error: Error | null
}

export class DemoErrorBoundary extends Component<{ children: ReactNode; name?: string }, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="docs-react-demo docs-react-demo--error">
          <p>
            Demo failed to render
            {this.props.name ? `: ${this.props.name}` : ''}
          </p>
          <pre>{this.state.error.message}</pre>
        </div>
      )
    }
    return this.props.children
  }
}
