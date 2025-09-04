// promise itself is not asynchronous...ye sirf result represent krta hai...
const promiseone = new Promise((resolve , reject) =>{ // isko queue mei daalde
    //do an async task
    //db calls , cryptograpghy, network
    setTimeout(()=>{ // constructor ke andar jo function hoota hai wo immediately run krta hai
        console.log("task is done")
        resolve() // tells promise ki complete hoogaya hai.


    }, 2000)
})

promiseone.then(() =>{
    console.log("promise consumed")
}) // some connection with resolve...basiclly promise hoogaya hai uski confirmation callback

new Promise((resolve,reject) =>{
    setTimeout(() =>{
        console.log("hooogaya")
        resolve()

    } , 2000)

}).then(()=>{
    console.log('doneeee jiii')

})

const promisethree = new Promise((resolve,reject)=>{
    setTimeout(() =>{
        resolve({type:"data" , name:"arnav" , id:'gndu69'}) // calls function inside then()

    },2000)

})
promisethree.then((data)=>{
    console.log(data)


})
const promisefour = new Promise((resolve ,reject) =>{
    setTimeout(() =>{
        let error =false
        if (!error) {
            console.log("no error")
            resolve({type:"data" , name:"arnav" , id:'gndu69'})
        }
        else {
            reject('ERROR')
        }

    } , 2000)
})
promisefour
    .then((data) =>{
    console.log(data)
    return data.name //ye next then ko milega ..chaining
})
    .then((retur) =>{
    console.log(retur)
})
    .catch((str) =>{ // promise execute hua pr -- jo krna tha vo nai kiya
    console.log(str)

}).finally(()=>{
    console.log("either resolve or rejected")
})

const promisefive =new Promise((resolve , reject) =>{
    setTimeout(() =>{
        let error =true
        if (!error) {
            console.log("no ")
            resolve({type:"data" , name:"bund" , id:'gndu'})
        }
        else {
            reject('ERROR')
        }

    } , 2000)
})
async function consumepromisefive(){
    try{
        const res = await promisefive
        {
            /*
            why we say await....hum yeh kehre hai ki wait krrrrr...
            promise ko resolve hoone de phir tuje value deta huunn...
             */
        }
        console.log(res)
    }
    catch (err) {
        console.log(err)
    }
// try catch used to curtail error
}
consumepromisefive()
async  function getallusers(){
    const res =await fetch('https://catfact.ninja/fact') // fetch bhi promise hai
    // console.log(res)
    console.log(typeof res)
    const data = await res.json()//.json convert krne mei time lgta hai await karana padega
    console.log(data)
}
getallusers()
//sawal yeh hai ki yeh pehle kyu execute hua -- maybe high priority queue