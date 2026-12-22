// Global variable
const browserVersion = 'chrome'
// var
function getBrowserVersion (){
    if (browserVersion === 'chrome') {
        var browserVersion = 'firefox'
    }
    console.log(browserVersion);
    
}

//let

function getBrowserVersion (){
    if (browserVersion === 'chrome') {
        let browserVersion = 'firefox'
    }
    console.log(browserVersion);
    
}
getBrowserVersion()