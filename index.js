//What if I ask you the following question —
//  Give me an input string that outputs a SHA-256 hash that starts with 00000 . 
// How will you do it?

// const crypto = require('crypto');
// function findhash (prefix) {
//     let input = 0;
//     const inputt = input.toString();
// const hash = crypto.createHash('sha256').update(inputt).digest('hex');
// if(hash.startsWith(prefix)) {

//     return {input:inputt, Hash: hash}
//     input++
// } 
    

// }

// const result = findhash("0000")
// console.log(result);

 const crypto = require('crypto');
function findHash(prefix) {
    let input = 0;
    while (true) {
        const hash = crypto.createHash('sha256').update(input.toString()).digest('hex');
        if (hash.startsWith(prefix)) {
            return { input: input.toString(), hash };
        }
        input++;
    }
}

const result = findHash("00000"); // 5 zeros
console.log(result);
