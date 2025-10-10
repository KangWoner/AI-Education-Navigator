import React, { useState } from 'react';
import { MindMapNode as MindMapNodeType } from '../types';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';

interface MindMapNodeProps {
  node: MindMapNodeType;
  onNodeSelect: (node: MindMapNodeType) => void;
  level?: number;
  index?: number;
}

const level1Colors = [
  'bg-rose-500 hover:bg-rose-400',
  'bg-amber-500 hover:bg-amber-400',
  'bg-emerald-500 hover:bg-emerald-400',
  'bg-indigo-500 hover:bg-indigo-400',
];

const MindMapNode: React.FC<MindMapNodeProps> = ({ node, onNodeSelect, level = 0, index = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(level === 0);
  const hasChildren = node.children && node.children.length > 0;

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleNodeClick = () => {
    onNodeSelect(node);
  };

  const nodeBaseStyle = "relative flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 shadow-md";
  
  let nodeColorStyle = "bg-gray-700 hover:bg-gray-600 text-gray-200";
  if (level === 0) {
    nodeColorStyle = "bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg";
  } else if (level === 1) {
    nodeColorStyle = `${level1Colors[index % level1Colors.length]} text-white shadow-lg`;
  }
  
  const nodeTextStyle = level < 2 ? "font-bold text-md" : "font-medium";


  return (
    <div className="flex items-start my-2">
      <div className="flex flex-col items-center">
        <div className={`${nodeBaseStyle} ${nodeColorStyle}`} onClick={handleNodeClick}>
          <span className={nodeTextStyle}>{node.label}</span>
          {hasChildren && (
            <button
              onClick={handleToggleExpand}
              className="ml-3 p-1 rounded-full bg-black/20 hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {isExpanded ? <MinusIcon /> : <PlusIcon />}
            </button>
          )}
        </div>
      </div>
      {isExpanded && hasChildren && (
        <div className="pl-8 pt-2 mt-1 border-l-2 border-gray-600">
          {node.children?.map((child, i) => (
            <MindMapNode key={child.id} node={child} onNodeSelect={onNodeSelect} level={level + 1} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MindMapNode;
