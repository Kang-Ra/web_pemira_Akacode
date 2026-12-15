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

const tanggalsekarang = new Date("");

window.addEventListener("DOMContentLoaded", () => {
    const kontenasli = document.querySelector("#kontenasli");
    const skeletonloading = document.querySelector("#skeletonloading");
    setTimeout(() =>{
        skeletonloading.classList.add("hide");
    skeletonloading.classList.remove("deks:flex");
    kontenasli.classList.remove("hide");
    },2000)

})

// cek apakah tahapan pemira telah selesai

const cardpersiapan = document.querySelector("#card-persiapan"); 
const cardverifikasi = document.querySelector("#card-verifikasi"); 
const cardkampanye = document.querySelector("#card-kampanye"); 
const cardvoting = document.querySelector("#card-voting"); 
const cardpenghitungan = document.querySelector("#card-penghitungan"); 
const cardpengumuman = document.querySelector("#card-pengumuman"); 

function ubahwarnabgjikatanggallewat(cardpersiapan, cardverifikasi, cardkampanye, cardvoting, cardpenghitungan, cardpengumuman){
    const deadlinepersiapan = new Date("2027-1-19");
    const deadlineverifikasi = new Date("2027-1-29");
    const deadlinekampanye = new Date("2027-1-30");
    const deadlinevoting = new Date("2027-2-6");
    const deadlinepenghitungan = new Date("2027-2-7");
    const deadlinepengumuman = new Date("2027-2-8");

    if( tanggalsekarang >= deadlinepersiapan){
        cardpersiapan.classList.add("bg-purple");
    }

    if( tanggalsekarang >= deadlineverifikasi){
        cardverifikasi.classList.add("bg-purple");
    }

    if( tanggalsekarang >= deadlinekampanye){
        cardkampanye.classList.add("bg-purple");
    }

    if( tanggalsekarang >= deadlinevoting){
        cardvoting.classList.add("bg-purple");
    }

    if( tanggalsekarang >= deadlinepenghitungan){
        cardpenghitungan.classList.add("bg-purple");
    }

    if( tanggalsekarang >= deadlinepengumuman){
        cardpengumuman.classList.add("bg-purple");
    }
}

ubahwarnabgjikatanggallewat(cardpersiapan,cardverifikasi,cardkampanye,cardvoting,cardpenghitungan,cardpengumuman);

// cek apakah tahapan pemira telah selesai


// ubah ukuran tinggi grafik berdasarkan textcontent persen grafik

const grafik1 = document.querySelectorAll(".grafik1"); 
const grafik2 = document.querySelectorAll(".grafik2");
const persengrafik1 = document.querySelector("#persengrafik1");
const persengrafik2 = document.querySelector("#persengrafik2");

function ubahtinggigrafik(grafik,persengrafik){

grafik.forEach((e)=>{
e.style.height = persengrafik.textContent;
})

persengrafik.textContent = `(${persengrafik.textContent})`;

}

ubahtinggigrafik(grafik1,persengrafik1);
ubahtinggigrafik(grafik2,persengrafik2);

// ubah ukuran tinggi grafik berdasarkan textcontent persen grafik