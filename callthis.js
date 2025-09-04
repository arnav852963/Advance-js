function  setusername(username){
    this.username = username;
}
function  createusername(username , email, password){
    // setusername(username) ... call ko hold nai krega...immediately execute hone ke badh ..discard krdega
    //setusername.call(username) // username ka access hi nai milega.KYYUKI .CALL LAGANA HAI JO CONTEXT KO HOLD KRKE RAKHEGA
    setusername.call(this , username) // abb hoga ..kyuki this...iss function ke context ka hai
    this.email= email;


    this.password = password
}
const chai = new createusername("chai" ,"@gmail" , "jjdjd")
console.log(chai) // username print nai hooga kyuki this pointing to G.E.C



/*
BASICALLLY JO THIS KA CONTEXT HAI CREATE.. KE LIYE USI THIS KO DEDIYA SETUSERNAME KO
 */