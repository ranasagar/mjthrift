import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
          {/* Glitch Background */}
          <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-5 bg-cover pointer-events-none mix-blend-screen"></div>
          
          <div className="relative z-10 border border-red-500/30 bg-black/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl shadow-red-900/40 max-w-md w-full">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/50 animate-pulse">
              <AlertTriangle className="text-red-500" size={32} />
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-2 tracking-tighter">
              SYSTEM <span className="text-red-500 animate-glitch">FAILURE</span>
            </h1>
            
            <p className="text-gray-400 text-sm mb-6 font-mono">
              The Milijuli mainframe encountered a critical anomaly. 
              <br/>
              <span className="text-xs text-red-400 mt-2 block opacity-70">
                Error: {this.state.error?.message || 'Unknown Glitch'}
              </span>
            </p>

            <button 
              onClick={this.handleReset}
              className="w-full py-4 rounded-xl bg-red-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-500 transition-colors shadow-lg shadow-red-600/20"
            >
              <RefreshCw size={18} /> REBOOT SYSTEM
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;