import data from '../data/categories.json' with {type: 'json'};
import type * as ffTypes from '../types.ts';

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const allCats = data as ffTypes.Category[];

const shuffle = <T>(arr: T[]): T[] => {
    console.log(arr)

    let i = arr.length - 1;
    while (i > 0) {
        let j = Math.floor((i + 1) * Math.random());
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i--;
    }
    return arr;
}

export const generateBoard = (): ffTypes.GameBoard => {
    let boardGen: ffTypes.GameBoard;

    let letters: ffTypes.Letter[] = shuffle([...alphabet]).slice(0,5) as ffTypes.Letter[];
    let categories = shuffle([...allCats]).slice(0,5);

    boardGen = {
        letters,
        categories
    }
    return boardGen;
}