// 저장 이력이 없는 Python 로드맵에 기본 카드 5개와 카드별 개념 9개 제공
const cards = Array.from({ length: 5 }, (_, index) => ({
  id: `card-${index + 1}`,
  number: index + 1,
  title: '시작과 기본 문법',
  items: Array.from({ length: 9 }, (_, itemIndex) => ({
    id: `card-${index + 1}-item-${itemIndex + 1}`,
    title: '컴파일·링크·실행 과정',
    completed: false,
  })),
}));

export default cards;
