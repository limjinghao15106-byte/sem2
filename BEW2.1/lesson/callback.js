function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

// The function passed as the second argument is the callback
greet("John", function () {
  console.log("This is a callback function");
});

//The functionn that you pass in can be used as an argument

function task1(callback) {
  setTimeout(function () {
    console.log("Task 2 complated");
    callback();
  }, 2000);
}

function task2(callback) {
  setTimeout(function () {
    console.log("Task 2 complated");
    callback();
  }, 1000);
}

task1(function () {
  task2(function () {
    console.log("All the task is completed");
  });
});
// ↑ callback hell
