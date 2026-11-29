import { caesarCipher } from "./caesarCipher.js"

test('Single word lowercase string, no wrapping', () => {
    expect(caesarCipher("hello",1)).toBe("ifmmp");
    expect(caesarCipher("macaroni",8)).toBe("uikizwvq");
});

// test('Single word lowercase string, wrapping', () => {
//     expect(caesarCipher("zoom", 17)).toBe("qffd");
//     expect(caesarCipher("xyz", 3)).toBe("abc");
// });

// TESTS:
// x - single word lowercase string, no wrapping
// single word lowercase string, wrapping
// single word lowercase string, wrapping with negative shift
// single word string, case preservation
// multiword string, punctuation and spaces

// include in each test passing a negative x value