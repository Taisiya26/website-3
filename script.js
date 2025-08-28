
let email = document.getElementById("email");
let info = document.getElementById("info");
let first = document.getElementById("firstname");
let last = document.getElementById("lastname");
let phone = document.getElementById("phone");
let btn = document.getElementById("b");
btn.addEventListener('click',()=>{
let et = email.value
let pn = phone.value
if(et.includes("@")){
if(pn != "" ){
email.value = ""
info.value = ""
first.value = ""
last.value = ""
phone.value = ""
}else{
alert("phone is invalid")
}
}else{
alert("Email is invalid")
}
})
