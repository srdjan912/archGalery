export interface Project {
  id: number;
  title: string;
  location: string;
  year: number;
  category: string;
  description: string;
  imageUrl: string;
  images?: string[];
  architect: string;
  area: string;
}
