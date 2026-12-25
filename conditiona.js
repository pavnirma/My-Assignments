function launchBrowser(browserName) {
    if (browserName === 'chrome') {
        console.log('Launch Chrome');
    } else {
        console.log('Other Broser');
    }
}

function runTests(testType) {
    switch (testType) {
        case 'smoke':
            console.log('Run Smoke');
            break;
    case 'sanity':
            console.log('Run Sanity');
            break;
    case 'regression':
            console.log('Run regression testing');
            break;
        default:
            console.log('Run Smoke');
            
            break;
    }
}
launchBrowser('chrome')
runTests('sanity')