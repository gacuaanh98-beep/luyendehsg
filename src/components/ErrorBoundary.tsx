import { Component, type ErrorInfo, type ReactNode } from 'react';
import { MotherHenLogo } from './MotherHenLogo';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDF8F0] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FFFDF9] border border-[#E6D5BE] rounded-2xl p-8 text-center">
            <MotherHenLogo size={64} className="mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-[#2B2118] mb-2">Đã có sự cố nhỏ xảy ra</h1>
            <p className="text-base text-[#6B5847] mb-6 leading-relaxed">
              Bài làm của em vẫn được tự động lưu trên máy. Hãy tải lại trang để tiếp tục nhé.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-semibold transition-colors cursor-pointer"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
