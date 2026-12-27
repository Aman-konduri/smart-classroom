import { Component } from "react";
export function ErrorState() {
  return (
    <main className="empty min-h-screen">
      <h1>Dashboard unavailable</h1>
      <p>Refresh to reconnect to your classroom.</p>
      <button className="primary" onClick={() => location.reload()}>
        Try again
      </button>
    </main>
  );
}
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    return this.state.failed ? <ErrorState /> : this.props.children;
  }
}
