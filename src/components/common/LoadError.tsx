import { Component } from 'react';
import type { ReactNode } from 'react';

export default class LoadError extends Component<
  { children: ReactNode; message: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="shell section load-error" role="alert">
        <p>{this.props.message}</p>
        <button
          className="button secondary"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </div>
    );
  }
}
