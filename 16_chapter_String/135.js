const user = {
    name : "Vidya",
    printName(){
        return this.name;
    }
}
let s= user.printName()
console.log(user.name);
console.log(s);