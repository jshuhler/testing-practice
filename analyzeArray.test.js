import { analyzeArray } from "./analyzeArray.js"

const array = [1,8,3,4,2,6]

test ('analyze full array', () => {
    expect(analyzeArray(array)).toMatchObject({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
});