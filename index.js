/*const cart = ["shoes", "pants", "kurta"];

createOrder(cart)
.then(function(orderId){
   console.log("order id is", orderId)
})
.catch(function(err){
    console.log(err.message)
})
.then(function(orderId){
    return proceedToPayment(orderId)
})
.then(function(paymentInfo){
    console.log("your payment information: ", paymentInfo)
})
.then(function(paymentInfo){
    return orderSummary(paymentInfo)
})
.then(function(summary){
    console.log("Summary: ", summary)
})
.then(function(summary){
    return updatWallet(summary)
})
.then(function(newBalance){
    console.log("your new balance is: ", newBalance);
})
.catch(function(err){
    console.log(err.message);
})


//producer section
function createOrder(){
    return new Promise(function(resolve,reject){
        const orderId = 12345;
        if(!validateCart){
            const err = new Error("Cart is not valid")
            reject(err)
        } else {
            resolve(orderId)
        }
    })
}

function proceedToPayment(){
    return new Promise(function(resolve,reject){
        resolve("Payment successful")
    })
}

function orderSummary(){
    return new Promise(function(resolve,reject){
        resolve("Summary generated")
    })
}

function updatWallet(){
    return new Promise(function(resolve,reject){
        const err = new Error("Something went wrong")
        resolve("$567")
    })
}

function validateCart(){
    return true;
}

const p1 = new Promise(function(resolve,reject){
   setTimeout(function (){
    resolve("First promise created by sajjad go to setTimeOut")
   }, 5000)
});

const p2 = new Promise(function(resolve,reject){
    setTimeout(function (){
        resolve("Second promise created by sajjad")
    }, 1000)
})

async function handlePromise(){
    
    const val = await p1;
    console.log("Sajjad here with js")
    console.log(val);

    const val2 = await p2;
    console.log("sajjad is here with handling promise2")
    console.log(val2);
}

handlePromise();

console.log("created something to check it will be print or not");*/


function capitalizeWord(){
    let sentence = prompt("Enter sentence")

    if(sentence){
        let result = sentence
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");

        document.getElementById("result").innerText = result;

    }
}

//problem 2
function reverseWord(){
    let userInput = prompt("Enter a sentence");
    if(userInput){
        let words = userInput.split(" ");

        let reverseWords = words.map(word =>
            word.split("").reverse().join("")
        );

        let result = reverseWords.join(" ");

        document.getElementById("res1").innerText = result;
    }
}


//problem 3 checking vowels in sentence
function checkVowels(){
    let sentence = prompt("Enter a sentence")
    if(sentence){

    let changeToLowerCase = sentence.toLowerCase();

    let vowels = "aeiou";

    let count = 0;
    for(char of changeToLowerCase){
        if(vowels.includes(char)){
            count++;
        }
     }
     document.getElementById("res2").innerText = `Total vowels ${count}`;

    }
}
