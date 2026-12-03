const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

function caesarCipher(str,key) {
    const splitStr = str.split("");
    let codedStr = [];
    let shiftKey;
    let originalIndex;
    for (let i = 0; i < splitStr.length; i++) {
        if (!alphabet.includes(splitStr[i])) {
            codedStr.push(alphabet[i]);
        } else {
            if (isUpperCase(splitStr[i]) === true) {
                originalIndex = alphabet.indexOf(splitStr[i].toLowerCase())
            } else {
                originalIndex = alphabet.indexOf(splitStr[i]);
            };
            if (key + originalIndex > 25) {
                shiftKey = (key + originalIndex) % 26;
            } else if (key + originalIndex < 0) {
                shiftKey = key + originalIndex + 26;
            } else {
                shiftKey = key + originalIndex;
            };
            if (isUpperCase(splitStr[i]) === true) {
                codedStr.push(alphabet[shiftKey].toUpperCase());
            } else {
                codedStr.push(alphabet[shiftKey]);
            };    
        }
        
    };

    splitStr
    
    console.log(codedStr.join(""))
    return codedStr.join("");
};

const isUpperCase = (str) => str === str.toUpperCase();

// caesarCipher("hello",1)
// caesarCipher("macaroni",8)
// caesarCipher("zoom", 17)
// caesarCipher("xyz",3)
caesarCipher("Hello, World!",7)