//function to reverse a str
function reverseString(str) {
    let char = str.split('')
    let reversed = ''
    for (let i = char.length-1; i >= 0; i--) {
       reversed = reversed + char[i]
        
    }
    console.log('Reversed Str:',reversed);
    return reversed
}

//function for Palindrome
function isPalindrome(str) {
    let reversed = reverseString(str)
    if (str == reversed) {
        return true
    } else {
        return false
    }
}

console.log(isPalindrome('madam'));
console.log(isPalindrome('level'));
console.log(isPalindrome('dad'));
console.log(isPalindrome('Palindrome'));

