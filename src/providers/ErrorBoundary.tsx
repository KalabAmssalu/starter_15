"use client";

import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
	children: ReactNode;
	fallback?: ReactNode;
}

interface State {
	hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
	override state: State = { hasError: false };

	static getDerivedStateFromError(_: Error): State {
		return { hasError: true };
	}

	override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error("Error:", error, errorInfo);
	}

	override render() {
		if (this.state.hasError) {
			return this.props.fallback || <div>Something went wrong</div>;
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
