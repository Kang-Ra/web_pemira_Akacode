// Interaktif Navbar
const navbar = document.querySelector("#navbar");
const navawal = document.querySelector("#navawal");
const navawaldeks = document.querySelector("#navawaldeks");
const toglenav = document.querySelector("#toglenav");
const dropdownnav = document.querySelector("#dropdownnav");
const closenav = document.querySelector("#closenav");

toglenav.addEventListener("click",function(){
dropdownnav.classList.remove("hide");
closenav.classList.remove("hide");
closenav.classList.add("animation-fade-on");
dropdownnav.classList.add("animation-fade-on");
dropdownnav.classList.remove("animation-fade-of");
});

closenav.addEventListener("click", function(){
closenav.classList.add("hide");
dropdownnav.classList.remove("animation-fade-on");
dropdownnav.classList.add("animation-fade-of");
closenav.classList.add("animation-fade-of");
setTimeout(function(){
dropdownnav.classList.add("hide");
},700)

});

window.addEventListener("scroll",function(){
 if(window.scrollY > 50){
    navawal.classList.add("ease-in-out", "duration-300", "blur-sm");
    navawaldeks.classList.add("ease-in-out", "duration-300", "blur-sm");
    dropdownnav.classList.add("ease-in-out", "duration-300", "blur-sm");
 }
});
// Interaktif Navbar