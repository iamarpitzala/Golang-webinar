export interface SlideData {
  id: number;
  type: 'title' | 'content' | 'split' | 'code' | 'table';
  content: any; // We'll type this more specifically or just use React nodes
  notes: string;
}
