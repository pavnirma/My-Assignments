let arr = ['Pavithra', 28, true, 'Amazon']
console.log(arr.length);

//push()
console.log(arr.push('Welcome','to','Playwright'));
console.log(arr);

//pop()
console.log(arr.pop());
console.log(arr);

//shift()
let shiftedarray = arr.shift()
console.log(shiftedarray);
console.log(arr);

//unshift()
let unshiftedarray = arr.unshift('Pavnirma')
console.log(unshiftedarray);
console.log(arr);

//includes()
let fruits = ['apple','mango','orange']
console.log(fruits.includes('apple'));
console.log(fruits.includes('banana'));

//indexOf()
let string = 'Playwright Automation Skill'
console.log(`Index value for the string ${string.indexOf('A',5)}`);

//join()
console.log(fruits.join());
console.log(fruits.join('-')); //delimitor

//reverse()
let string1 = 'Playwright'
console.log(string1.split('').reverse().join(''));

//sort()
let num = [23,78,1,2,0,20,89,56]
console.log(num.sort());
