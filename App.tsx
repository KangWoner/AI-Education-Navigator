import React, { useState, useCallback, useRef } from 'react';
import { MindMapNode as MindMapNodeType } from './types';
import { MIND_MAP_DATA } from './constants';
import Header from './components/Header';
import MindMapNode from './components/MindMapNode';
import ContentModal from './components/ContentModal';
import { generateEducationalContent } from './services/geminiService';

const App: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<MindMapNodeType | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const requestRef = useRef<number>(0);

  const handleNodeSelect = useCallback(async (node: MindMapNodeType) => {
    const requestId = requestRef.current + 1;
    requestRef.current = requestId;

    setSelectedNode(node);
    setIsLoading(true);
    setGeneratedContent('');
    setError('');
    setProgress(0);

    try {
      await generateEducationalContent(node.label, (currentProgress, content) => {
        if (requestRef.current === requestId) {
          setProgress(currentProgress);
          setGeneratedContent(content);
        }
      });
    } catch (err: any) {
      if (requestRef.current === requestId) {
        if (err instanceof Error && err.message.includes("API_KEY")) {
          setError("API 키가 설정되지 않았습니다. 관리자에게 문의하세요.");
        } else {
          setError('콘텐츠를 생성하는 데 실패했습니다. 잠시 후 다시 시도해 주세요.');
        }
        console.error(err);
      }
    } finally {
      if (requestRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, []);

  const closeModal = () => {
    setSelectedNode(null);
    setGeneratedContent('');
    setError('');
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      <Header />
      <main className="p-4 sm:p-8 lg:p-12 flex-grow">
        <div className="bg-gray-800 rounded-xl shadow-2xl p-6 lg:p-10 overflow-x-auto">
          <h2 className="text-2xl font-bold text-cyan-400 mb-8 text-center">AI 교육 혁명과 미래 탐색</h2>
          <div className="flex justify-center">
             <MindMapNode node={MIND_MAP_DATA} onNodeSelect={handleNodeSelect} />
          </div>
        </div>
      </main>
      <footer className="text-center p-6 text-sm text-gray-500">
        본 앱의 콘텐츠는&nbsp;
        <a
          href="https://notebooklm.google.com/notebook/8e7ff2f3-1d1f-4f21-aac5-bd29d2b7cba0"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-gray-400 underline hover:text-cyan-400 transition-colors"
        >
          NotebookLM 문서
        </a>
        &nbsp;내용을 기반으로 구성되었습니다.
      </footer>
      {selectedNode && (
        <ContentModal
          node={selectedNode}
          content={generatedContent}
          isLoading={isLoading}
          error={error}
          onClose={closeModal}
          progress={progress}
        />
      )}
    </div>
  );
};

export default App;
