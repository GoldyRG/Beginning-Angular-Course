export interface Trail {
  id: string;
  name: string;
  miles: number;
  difficulty: 'easy' | 'moderate' | 'hard' | 'extreme';
}

export type TrailModel = Trail & {
  favorite: boolean;
};
