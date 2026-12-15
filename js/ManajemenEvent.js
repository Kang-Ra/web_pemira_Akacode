// Interaktif Navbar 

const navawal = document.querySelector("#navawal");
const toglenav = document.querySelector("#toglenav");
const navside = document.querySelector("#navside");
const tutupnavside = document.querySelector("#tutupnavside");
const judulnav = document.querySelector("#judulnav");
const listnavcontainer = document.querySelector("#list-nav-container");
const profilnav = document.querySelector("#profilnav");

window.addEventListener("scroll",function(){
 if(window.scrollY > 50){
    navawal.classList.add("ease-in-out", "duration-300", "blur-sm",);
 }
});

toglenav.addEventListener("click", () => {
    navside.classList.remove("hide");
    judulnav.classList.remove("hide");
    judulnav.classList.add("animation-fade-on");
    listnavcontainer.classList.remove("hide");
    listnavcontainer.classList.add("animation-fade-on");
    setTimeout(() => {
      profilnav.classList.remove("hide");
    },250)
    profilnav.classList.add("animation-fade-on");
    navside.classList.add("animation-w-0-8");
    navside.classList.remove("animation-w-8-0");
})

tutupnavside.addEventListener("click", () => {
    navside.classList.add("animation-w-8-0");
    navside.classList.remove("animation-w-0-8");
    setTimeout(()=>{
         navside.classList.add("hide");
    },250)
    judulnav.classList.remove("animation-fade-on");
    judulnav.classList.add("hide");
    listnavcontainer.classList.remove("animation-fade-on");
    listnavcontainer.classList.add("hide");
    profilnav.classList.remove("animation-fade-on");
    profilnav.classList.add("hide");
})

function ubahwarnanavlink(navlist, navlink){
    navlist.addEventListener("mouseenter", () =>{
navlink.classList.add("text-purple-black");
navlink.classList.remove("text-white");
    })
    navlist.addEventListener("mouseleave", () => {
navlink.classList.remove("text-purple-black");
navlink.classList.add("text-white");
    })
}

ubahwarnanavlink(document.querySelector(".list-nav1"), document.querySelector(".link-nav1"));
ubahwarnanavlink(document.querySelector(".list-nav2"), document.querySelector(".link-nav2"));
// Interaktif Navbar 


// Skeleton Loadinng

const tanggalsekarang = new Date();

window.addEventListener("DOMContentLoaded", () => {
    const kontenasli = document.querySelector("#kontenasli");
    const skeletonloading = document.querySelector("#skeletonloading");
    setTimeout(() =>{
        skeletonloading.classList.add("hide");
    skeletonloading.classList.remove("deks:flex");
    kontenasli.classList.remove("hide");
    },2000)

})

// isi input tahun berdarkan tahun sekarang

const  inputtahun = document.querySelector("#inputtahun");

inputtahun.value = tanggalsekarang.getFullYear();

// isi input tahun berdarkan tahun sekarang

// klik radio 

const  radiofake1 = document.querySelector("#urut-1"); 
const  radio1 = document.querySelector("#radio-urut1");
const  radiofake2 = document.querySelector("#urut-2"); 
const  radio2 = document.querySelector("#radio-urut2");
const  radiofake3 = document.querySelector("#urut-3"); 
const  radio3 = document.querySelector("#radio-urut3");
const containerprofil1 = document.querySelector("#containerinputprofil1");
const containerprofil2 = document.querySelector("#containerinputprofil2");

function aktifkanradio(radiofake1, radio1, radiofake2, radio2, containerprofil1, containerprofil2){
  radiofake1.addEventListener("click",()=>{
    radio1.checked = true;
    radio2.checked = false;

    if(radio1.checked){
        radio2.checked = false;
                radiofake1.classList.remove("text-purple");
        radiofake1.classList.add("bg-purple", "text-white");
        
        radiofake2.classList.remove("text-white", "bg-purple");
        radiofake2.classList.add("text-purple");

        containerprofil1.classList.remove("hide");
        containerprofil2.classList.add("hide");
    }
  })

  radiofake2.addEventListener("click",()=>{
    radio2.checked = true;
    radio1.checked = false;

    if(radio2.checked){
        radio1.checked = false;
                radiofake2.classList.remove("text-purple");
        radiofake2.classList.add("bg-purple", "text-white"); 
    
        radiofake1.classList.remove("text-white", "bg-purple");
        radiofake1.classList.add("text-purple");
    }

    containerprofil1.classList.remove("hide");
    containerprofil2.classList.remove("hide");
  })

}

aktifkanradio(radiofake1, radio1, radiofake2, radio2, containerprofil1, containerprofil2);

// klik radio 

// tambah border dan warna teks input date focus 

for( let i = 1; i < 8; i++ ){
   let labeltanggal = document.querySelector(`#labelpersiapan${i}`);
   let tanggal = document.querySelector(`#tanggal-persiapan${i}`);

    tanggal.addEventListener("focus", ()=>{
        labeltanggal.classList.remove("text-white");
        labeltanggal.classList.add("text-purple");

        tanggal.classList.add("border-3", "border-purple");
    })

    tanggal.addEventListener("blur", ()=>{
        labeltanggal.classList.remove("text-purple");
        labeltanggal.classList.add("text-white");

        tanggal.classList.remove("border-3", "border-purple");
    })
   }

// tambah border dan warna teks input date focus 