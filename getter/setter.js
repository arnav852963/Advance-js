class user{
    constructor(email, pw) {
        this.email=email
        this.password =pw
    }
    grp(){
        console.log(this)
    }
    get password(){
        return `${this.password_flaw}krib`
    }
    set password(password){
        this.password_flaw = password.toUpperCase()
    }
}
const instance_1 = new user('@' , 'abc')
console.log(instance_1.grp())
{
    /*
    well ....jab tum password ko get krne ki koshish kroge .....
    toh GET AUR SET FUNCTION ACTIVATE HOOJAYENGE
    pehlevalue set hoogi...
    then get activate hoooga...
    value set ek completely new variable mei hoori hai jiska construcor
    valle variable se koi lena dena nai
     */
}