export interface SlideImage {
  id: number;
  url: string;
  title: string;
  description: string;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'tech' | 'petal';
  color: string;
  angle: number; // Dùng cho hiệu ứng đung đưa của cánh hoa
  swaySpeed: number;
}