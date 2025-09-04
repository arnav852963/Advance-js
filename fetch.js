{
    // function bhi ek object hai
}

// function addfivr(int) {    //functionn is also an function but object
//     console.log(this) // this will have its default values but method value is empty and thats what prototype does
//     return int+5
//
//  }
//  addfivr.power =2
// console.log((addfivr(6)))
// console.log((addfivr.power)) // object
// console.log(addfivr.prototype) // .prototype fivr ka this object hai
//
// function user(username , score) {
//     this.username= username //baically trreat this as an empty object created
//     this.score  = score      // this is current context
//     console.log(this)
// }
// user.prototype.increment = function () {
//     this.score++
// }
// user.prototype.printme = function (){
//     console.log(`socre is : ${this.score}`)
// }
// user.prototype.printthis = function (){
//     console.log(`the object created ${this}`)
// }
// console.log(new user("arnav" , 7.66)) // 'new' create an empty object for every instance
// new user("arna" , 7).printme()  // -------^
// {
//    /* 1.creates a new empty object{}
//       2.sets this inside the function to point to new object
//             this.username = username ------>this is stores in an empty object this{}
//       3.links the new object to the prototype
//       4.return new objectautomatically
//     */
// }

//prototype portion
// let myname = "arnav   "
// let mycaste = "ticku    "
{
    /* goal is to add a truelength()
    property to every string
     */
}
/*let myheros = ["thor" , "rbj"]
let heroespower = {
    thor:"hammer",
    rbj:"suit",
    getpower: function (){
        console.log(`power ${this.thor}`)
    }
}
// lets add [property to the global object itself,,,toh string function sbkepasss aajayegi
Object.prototype.hitesh = function (){   // object is global object
    console.log("hitesh is present in all objects")
}
myheros.hitesh()
myheros.hitesh()

//inherittance
let a= {
    padha:true
}
let b ={
    check: true
}
Object.setPrototypeOf(b, a) // sets a as child , b as parent

*/
//truelength
String.prototype.truelength = function () {
    return this.trim()

}
let str = "          yeah         "
console.log(str.truelength().length)
console.log("             k                ".truelength())

