const nameInput=document.getElementById("name")
const emailInput=document.getElementById("email")
const passwordInput=document.getElementById("password")

const nameerror=document.getElementById("nameError")
const emailerror=document.getElementById("emailError")
const passworderror=document.getElementById("passwordError")

const nameValidate=()=>{
    const nameValue=nameInput.value.trim();
    if(nameValue===""){
        nameerror.textContent="Enter a name"
    }else{
        nameerror.textContent=""
    }

}

const emailValidate=()=>{
    const emailValue=emailInput.value.trim();
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(emailValue===""){
        emailerror.textContent="Enter a email"
    }
    else if(!emailValue.match(emailPattern)){
        emailerror.textContent="Enter a valid email like (upendra@gmail.com)"
    }
    else{
        emailerror.textContent=""
    }
    
}

const passwordValidate=()=>{
    const passwordValue=passwordInput.value.trim();
    if(passwordValue===""){
        passworderror.textContent="Enter a password"
    } 
    else if(passwordValue.length <6){
        passworderror.textContent="password must be more than 6 characters"

    } else{
        passworderror.textContent=''
    }
}

nameInput.addEventListener("input", nameValidate);
emailInput.addEventListener("input", emailValidate);
passwordInput.addEventListener("input",passwordValidate);

document.getElementById("myForm").addEventListener("submit",(e)=>{
    e.preventDefault();
    nameValidate();
    emailValidate();
    passwordValidate();

if(!nameerror.textContent && !emailerror.textContent && !passworderror.textContent){
    alert("Form submitted successfully");
}
});