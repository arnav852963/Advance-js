class user{
    constructor(username , email , password) {
        this.usermane = username;
        this.email = email;
        this.password= password;
    }
      encrypt(){
        return `${this.password}abc`
    }


}
const chai = new user("lun" , "loda" , "dick")
console.log(chai.encrypt())

{
    /*
    can do it bycreating a function and then its prototupe
     */
}
{
    /*
    static function dont work for instances they are directly to be declared by class
     */

    /*
    extends to is used to inherit classes
     */
    // super keyword is used instead .call(this, variable)
}