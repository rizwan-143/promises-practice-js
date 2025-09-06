// promises is used to executed parallel of code
// fetch method returns promise
// js is single threded so if we dont use promise then the whole code would be blocked
const myPromise = new Promise(function(resolve , reject) {
   setTimeout(() => {
    console.log('hello world !');
    reject('error occcured')
   }, 3000);
})

myPromise.then((value) => console.log(value))
.catch((error) => console.log('something error occur' , error))



// fetch it self also return promise

fetch('here goes api link').then((res) => res,JSON()).then((data) => console.log(data)
).catch((error) => console.log(error))

// promise with asyn await

async function  getData() {

    const data = await fetch('here goes api link')
    const items = data;
    console.log(items);
    
    
}