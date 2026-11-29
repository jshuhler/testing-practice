const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

export function caesarCipher(str,key) {
    const splitStr = str.split("");
    let codedStr = [];
    let shiftKey;
    for (let i = 0; i < splitStr.length; i++) {
        let originalIndex = alphabet.indexOf(splitStr[i]);
        if (key + originalIndex > 25) {
            shiftKey = (key + originalIndex) % 26;
        } else if (key + originalIndex < 0) {
            shiftKey = key + originalIndex + 26;
        } else {
            shiftKey = key + originalIndex;
        };
        codedStr.push(alphabet[shiftKey]);
    };
    // console.log(codedStr.join(""))
    return codedStr.join("");
};

// caesarCipher("hello",1)
// caesarCipher("macaroni",8)
// caesarCipher("zoom", 17)
// caesarCipher("xyz",3)