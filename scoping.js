let genderType = 'female'
function printGender() {
    let color = 'brown'
    if (genderType.startsWith('female')) {
        var age = 30
        let color = 'pink'
        console.log('inside', color);
    }
    console.log('outside', color);
    console.log('outside', age);
}
printGender()
console.log('gender type', genderType);

genderType = 'male'
console.log('changer gender value to male');
printGender()
console.log('new gender type', genderType);

