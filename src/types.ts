export type Letter = 

    | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' 
    | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T' 
    | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';

export interface Category {
  id: number;
  name: string;
}

export interface GameBoard {
  letters: Letter[];       // 5 random letters
  categories: Category[];  // 5 random categories
}