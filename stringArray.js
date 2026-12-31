//Split()
let string = 'Testleaf Playwright Automation Course'
let words = string.split(' ')

let lastWord = words[words.length - 1]
let length = lastWord.length

console.log(length);

//trim() & split()
let string1 = '  Playwright Automation  '
let trimmedString = string1.trim()
console.log(trimmedString);

let words1 = trimmedString.split(' ')
let lastWord1 = words1[words1.length - 1]
let length1 = lastWord1.length

console.log(length1);