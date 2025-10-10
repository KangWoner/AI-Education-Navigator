
import { MindMapNode } from './types';

export const MIND_MAP_DATA: MindMapNode = {
  id: 'root',
  label: '인공지능 시대의 교육 혁명과 미래',
  children: [
    {
      id: '1',
      label: 'AI 기술의 현재와 미래 전망',
      children: [
        {
          id: '1-1',
          label: 'AI 발전 단계',
          children: [
            { id: '1-1-1', label: '현재 (1단 수준)' },
            { id: '1-1-2', label: '과거 (판단형 AI)' },
            { id: '1-1-3', label: '현재 (생성형 AI)' },
            { id: '1-1-4', label: '곧 등장 (에이전트 AI/비서형 대행)' },
            { id: '1-1-5', label: '먼 미래 (통합형 AI)' },
          ],
        },
        {
          id: '1-2',
          label: 'AI의 영향성',
          children: [{ id: '1-2-1', label: '양면성 보유 (따뜻함 vs 시스템 셧다운/악재)' }],
        },
        {
          id: '1-3',
          label: 'AI 기술 패권 영향',
          children: [{ id: '1-3-1', label: 'AI 지배 국가/기업가 세계 지배 가능성' }],
        },
      ],
    },
    {
      id: '2',
      label: 'AI 시대의 반도체 및 산업 구조 변화',
      children: [
        { id: '2-1', label: 'AI 핵심 반도체' },
        { id: '2-2', label: 'GPU vs HBM 중요도' },
        { id: '2-3', label: '산업 패권 예측' },
        { id: '2-4', label: 'AI 인프라 투자 규모' },
      ],
    },
    {
      id: '3',
      label: 'AI 시대의 미래 직업 및 인재상',
      children: [
        {
          id: '3-1',
          label: '미래 직업의 세 가지 분류',
          children: [
            { id: '3-1-1', label: 'AI 개발자' },
            { id: '3-1-2', label: 'AI 사령관(전문 분야 활용)' },
            { id: '3-1-3', label: '육체 노동자' },
          ],
        },
        {
          id: '3-2',
          label: '인력 양성 및 평가의 변화',
          children: [
            { id: '3-2-1', label: '전문 지식 가치 하락' },
            { id: '3-2-2', label: '필요한 능력' },
            { id: '3-2-3', label: '인재 평가 방식 변화 요구' },
          ],
        },
        { id: '3-3', label: 'AI가 대체하기 어려운 영역 (인간 고유 영역)' },
        { id: '3-4', label: 'AI 격차 심화' },
      ],
    },
    {
      id: '4',
      label: '대한민국 교육 혁신의 방향',
      children: [
        { id: '4-1', label: '중앙정부의 역할 및 지원' },
        {
          id: '4-2',
          label: '교육 방식 및 내용 변화 (전 국민 대상)',
          children: [
            { id: '4-2-1', label: '학교 시험 개편' },
            { id: '4-2-2', label: '교육 목표 전환' },
            { id: '4-2-3', label: '수업에 AI 적극 도입' },
            { id: '4-2-4', label: '수업의 개편' },
            { id: '4-2-5', label: '정보/AI 교육 강화' },
          ],
        },
        { id: '4-3', label: '특수 영재 교육 (1% 인재 육성)' },
        { id: '4-4', label: '교육 혁신 필요성' },
      ],
    },
  ],
};
