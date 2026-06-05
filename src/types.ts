export interface MapPin {
  id: string;
  name: string;
  desc: string;
  x: number; // percentage width
  y: number; // percentage height
  photo: string;
  date: string;
}

export interface PolaroidPhoto {
  id: string;
  emoji: string;
  label: string;
  rotation: number;
}
