const returned = {};

export function analyzeArray(arr) {
    const arrLength = arr.length;
    const average = arr.reduce((acc,cur) => acc + cur, 0) / arr.length;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const length = arr.length;
    return {
        average: average,
        min: min,
        max: max,
        length: length,
    };
};

