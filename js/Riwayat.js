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
ubahwarnanavlink(document.querySelector(".list-nav3"), document.querySelector(".link-nav3"));
// Interaktif Navbar 


// Skeleton Loadinng

const tanggalsekarang = new Date("2027-2-7");

window.addEventListener("DOMContentLoaded", () => {
    const kontenasli = document.querySelector("#kontenasli");
    const skeletonloading = document.querySelector("#skeletonloading");
    setTimeout(() =>{
        skeletonloading.classList.add("hide");
    skeletonloading.classList.remove("deks:flex");
    kontenasli.classList.remove("hide");
    },2000)

})

// Tampilkan Arsip Detail

const tomboldetail1 = document.querySelector("#tombol-detail1"); 
const tombolkembali1 = document.querySelector("#tombol-kembali1");
const containerdetail1 = document.querySelector("#container-detail1");
const tomboldetail2 = document.querySelector("#tombol-detail2"); 
const tombolkembali2 = document.querySelector("#tombol-kembali2");
const containerdetail2 = document.querySelector("#container-detail2");
const tomboldetail3 = document.querySelector("#tombol-detail3"); 
const tombolkembali3 = document.querySelector("#tombol-kembali3");
const containerdetail3 = document.querySelector("#container-detail3");

function tampilkandetail(tomboldetail, container, tombolkembali){
    tomboldetail.addEventListener("click", ()=>{
        container.classList.remove("hide");
        window.scrollTo({
            top: 0,
        });
    })
    tombolkembali.addEventListener("click", ()=>{
        container.classList.add("hide");
    })
}

tampilkandetail(tomboldetail1, containerdetail1, tombolkembali1);
tampilkandetail(tomboldetail2, containerdetail2, tombolkembali2);
tampilkandetail(tomboldetail3, containerdetail3, tombolkembali3);

// Tampilkan Arsip Detail

// Hitung Persen

const totalcalon1 = document.querySelector("#total-calon-1");
const totalcalon2 = document.querySelector("#total-calon-2");
const totalseluruh1 = document.querySelector("#total-seluruh-1");
const persencalon1 = document.querySelector("#persen-calon-1");
const persencalon2 = document.querySelector("#persen-calon-2");

const totalcalon3 = document.querySelector("#total-calon-3");
const totalcalon4 = document.querySelector("#total-calon-4");
const totalseluruh2 = document.querySelector("#total-seluruh-2");
const persencalon3 = document.querySelector("#persen-calon-3");
const persencalon4 = document.querySelector("#persen-calon-4");

const totalcalon5 = document.querySelector("#total-calon-5");
const totalcalon6 = document.querySelector("#total-calon-6");
const totalseluruh3 = document.querySelector("#total-seluruh-2");
const persencalon5 = document.querySelector("#persen-calon-5");
const persencalon6 = document.querySelector("#persen-calon-6");

function hitungpersen(totalcalon, totalseluruh, persencalon){
  const hasil = parseInt(totalcalon.textContent) / parseInt(totalseluruh.textContent) * 100;

persencalon.textContent = `( ${Math.round(hasil)}% )`;
}

hitungpersen(totalcalon1, totalseluruh1, persencalon1);
hitungpersen(totalcalon2, totalseluruh1, persencalon2);

hitungpersen(totalcalon3, totalseluruh2, persencalon3);
hitungpersen(totalcalon4, totalseluruh2, persencalon4);

hitungpersen(totalcalon5, totalseluruh3, persencalon5);
hitungpersen(totalcalon6, totalseluruh3, persencalon6);
// Hitung Persen