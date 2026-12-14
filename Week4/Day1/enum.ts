
//enum -> Enum is a user-defined type that represents a collection of named constant values


//numeric enum(by dafault)
// enum bugStatus{

// new,
// open,
// assigned,
// fixed,
// progress,
// closed

// }

// console.log(bugStatus)
// console.log(bugStatus.closed)


//string enum

// enum testResults{

//     pass="test is passed",
//     fail="test is failed",
//     skip="test is skipped"

// }

// console.log(testResults)

/* {
  pass: 'test is passed',
  fail: 'test is failed',
  skip: 'test is skipped'
} */
// console.log(testResults.pass);//test is passed


//heterogenous enum

enum appDetails{

    applicationName="testleaf",
    appVersion=5,
    appURL,
    maxAttempts=100,
    timeout
}

console.log(appDetails)


