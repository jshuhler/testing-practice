import { caesarCipher } from "./caesarCipher.js"

test('Single word lowercase string, no wrapping', () => {
    expect(caesarCipher("hello",1)).toBe("ifmmp");
    expect(caesarCipher("macaroni",8)).toBe("uikizwvq");
});

test('Single word lowercase string, wrapping', () => {
    expect(caesarCipher("zoom",17)).toBe("qffd");
    expect(caesarCipher("xyz",3)).toBe("abc");
});

test('Single word lowercase string, negative wrapping', () => {
    expect(caesarCipher("abc",-3)).toBe("xyz");
    expect(caesarCipher("uikizwvq",-8)).toBe("macaroni");
})

// TESTS:
// x - single word lowercase string, no wrapping
// x - single word lowercase string, wrapping
// x - single word lowercase string, negative wrapping
// single word string, case preservation
// multiword string, punctuation and spaces

// include in each test passing a negative x value