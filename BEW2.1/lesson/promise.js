const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    let age = 18;
    if (age < 21) {
      reject("You may not enter the bar");
    } else {
      resolve("You may enter the bar");
    }
  }, 2000);
});

console.log(promise);
//You need to use something called Then and Catch
promise
  .then((value) => console.log(value))
  .catch((error) => console.log("Error: ", error))
  .finally(() => console.log("Promise is settled!")); // Q: can you put argument in .finally
//Yes, but the value will always be "undefined"

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve(1);
    reject("Testing error with Promise Chain");
  }, 1000);
});
promiseChain
  .then((value) => {
    console.log(value);
    return value + 1;
  })
  .then((value) => {
    console.log(value);
    //Error Propagation - to spread, multiply, or transmit something
    // Meaning you are transmitting an error mid-away.
    throw new Error("Error in the second promise"); //Toggles this line to see the diff
    return value + 1;
  })
  .then((finalValue) => {
    console.log(finalValue);
  })
  .catch((error) => console.log("Error: ", error)) // If reject() is scalled, it will jump here
  .finally(() => console.log("Clean-up actions")); //This will run no matter if promise is successful or failed.

// Promise API (Promise.All)

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Pormise 1 completed");
  }, 2000);
});

Promise.all([promise1, promise2])
  .then((values) => console.log(values)) //('Promise1 completed','Promise 2 completed')
  .catch((error) => console.log)("Error:", error);
