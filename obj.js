// const obj = Object.getOwnPropertyDescriptor(Math , 'PI')
// console.log(obj)  // there are some hidden flags that prevent over writing
const pornsite = {
    name:"tubeperverzija.com"
     ,isoperational:true
}
console.log(Object.getOwnPropertyDescriptor(pornsite ,"name" )) // gives description of property of object...not object
/*
{
  value: 'tubeperverzija.com',
  writable: true,
  enumerable: true,
  configurable: true
}

 */
Object.defineProperty(pornsite , "name" , {
    writable:false,
    configurable:false,
    enumerable:false
})
console.log(Object.getOwnPropertyDescriptor(pornsite ,"name" ))
/*
{
  value: 'tubeperverzija.com',
  writable: false,
  enumerable: false,
  configurable: false
}

 */
for (let [key , value] of Object.entries(pornsite)){
    if (typeof value === "function") continue
    console.log(`${key} : ${value}`)
} // wont iterate name...
