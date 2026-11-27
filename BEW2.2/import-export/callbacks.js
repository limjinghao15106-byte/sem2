function greet(callback){
    console.log("Hello!")
    callback();//here we are calling back the function passed as an argument
}
//Notice how Hellow will be outputted first, followed by what we apssed in as an argument below

//Think of it essentially as calling an argument passed in as a fucntion, that is a callback.
greet(function sayName(){
    console.log("John Doe")

})
//Outputs:
//Hello!
//John Doe


function OutsideCalledFunction(passedAFunctionHere){
    console.log("This is a normal console log from  the native function itself")
    passedAFunctionHere()//Here, we call the function that is passed in
}

function insideFunction1(){
    console.log("this is from the first insideFunction")
}

function insideFunction2(   ){
    console.log("this is from the second insideFunction")
}

OutsideCalledFunction(insideFunction1)
OutsideCalledFunction(insideFunction2)