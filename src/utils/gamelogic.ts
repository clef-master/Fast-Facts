// import data from '../data/categories.json' with {type: 'json'};

interface Gameboard {
    
}

const shuffle = (arr: string[]): string[] => {
    // const nameArray = data.map(item => item.name);
    console.log(arr)

    let i: number = arr.length - 1;
    while (i > 0) {
        let j: number = Math.floor((i + 1) * Math.random());
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

