function numberType(number) {
    if (number > 0) {
        return 'positive'
    } else if (number < 0) {
        return 'negative'
    } else
        {
        return 'neutral'
    }
}
//let number = 25
//let number = -20
let number = 0
console.log(numberType(number));
