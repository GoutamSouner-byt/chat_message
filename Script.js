class user{
    constructor (n , c){
        this.name = n;
        this.color = c;
        this.message = function(text){
            console.log("Hello");
            let h2 = document.createElement("h2");
            h2.style.color = this.color;
            h2.textContent = `${this.name} : ${text}`;
            let messagechat = document.querySelector(".messagechat");
            messagechat.appendChild(h2);


        }

    }
}
let u1 = new user("manas","red");
let u2 = new user ("raja" ,"green");
let u3 = new user ("sumit" ,"blue");



let form = document.querySelector("form")
let input = document.querySelector("input")
let id = document.querySelector(".idcount")

form.addEventListener("submit" , function(e){
    e.preventDefault();

    console.log(input.value)
    u1.message(input.value)
    u2.message(input.value)
    u3.message(input.value)
})