import React from 'react';
import { MindMapNode } from '../types';
import LoadingSpinner from './icons/LoadingSpinner';

interface ContentModalProps {
  node: MindMapNode;
  content: string;
  isLoading: boolean;
  error: string;
  onClose: () => void;
  progress: number;
}

const ContentModal: React.FC<ContentModalProps> = ({ node, content, isLoading, error, onClose, progress }) => {
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-bold text-cyan-400">{node.label}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-full -mr-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          {isLoading && (
            <div className="mb-6">
              <div className='flex items-center space-x-4 mb-4'>
                <LoadingSpinner />
                <p className="text-lg text-gray-300">AI가 콘텐츠를 생성하고 있습니다...</p>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden border border-gray-600 shadow-inner">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="mt-2 text-right text-cyan-300 font-semibold">{Math.round(progress)}%</p>
            </div>
          )}

          {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
          
          <div
            className="prose prose-invert prose-p:text-gray-300 prose-headings:text-cyan-300 prose-strong:text-white prose-ul:text-gray-300 max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ContentModal;