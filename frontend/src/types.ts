export type Unit = 'm3' | 'm2' | 't' | 'pcs';

export interface WorkEntry {
  _id?: string;
  date: string;
  workType: string;
  volume: number;
  unit: Unit;
  performer: string;
  createdAt?: string;
  updatedAt?: string;
}
