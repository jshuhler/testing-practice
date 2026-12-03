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
});

test('Single word string, case preservation', () => {
    expect(caesarCipher("BuTTeR",7)).toBe("IbAAlY");
    expect(caesarCipher("UiKiZwVq", -8)).toBe("MaCaRoNi");
});

test('Multiword string, punctuation and case preservation', () => {
    expect(caesarCipher("Hello, World!",7)).toBe("Olssv, Dvysk!");
    expect(caesarCipher("And Backwards?",-9)).toBe("Reu Srtbnriuk?");
});

// TESTS:
// x - single word lowercase string, no wrapping
// x - single word lowercase string, wrapping
// x - single word lowercase string, negative wrapping
// x - single word string, case preservation
// multiword string, punctuation, spaces, and case preservation

// include in each test passing a negative x value