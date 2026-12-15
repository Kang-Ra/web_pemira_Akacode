let inputnim = document.querySelector("#innim");
let inputpw = document.querySelector("#inpw");
let placeholdernim = document.querySelector("#placeholdernim");
let placeholderpw = document.querySelector("#placeholderpw");

inputnim.addEventListener("focus", () => {

    placeholdernim.classList.add("hide");
})

inputnim.addEventListener("blur", () => {

    placeholdernim.classList.remove("hide");

    if(inputnim.value.length > 0){
        placeholdernim.classList.add("hide");
    }
    else{
        placeholdernim.classList.remove("hide");
    }

})


inputpw.addEventListener("focus", () => {

    placeholderpw.classList.add("hide");
})

inputpw.addEventListener("blur", () => {

    placeholderpw.classList.remove("hide");

    if(inputpw.value.length > 0){
        placeholderpw.classList.add("hide");
    }
    else{
        placeholderpw.classList.remove("hide");
    }

})

placeholdernim.addEventListener("click", () => {
    inputnim.focus();
})

placeholderpw.addEventListener("click", () => {
    inputpw.focus();
})