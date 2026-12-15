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

const tanggalsekarang = new Date("2027-2-6");

window.addEventListener("DOMContentLoaded", () => {
    const kontenasli = document.querySelector("#kontenasli");
    const skeletonloading = document.querySelector("#skeletonloading");
    setTimeout(() =>{
        skeletonloading.classList.add("hide");
    skeletonloading.classList.remove("deks:flex");
    kontenasli.classList.remove("hide");
    },2000)


    // Voting status On dan Of

const tanggaldeadline = new Date("2027-2-6");
const containerstatusof = document.querySelector("#containervotingof");
const containerstatuson = document.querySelector("#containervotingon");
const containercardbulat = document.querySelector("#containercardbulat")

if(tanggalsekarang >= tanggaldeadline ){
    containerstatusof.classList.add("hide");
    containerstatuson.classList.remove("hide");
    containerstatuson.classList.add("animation-fade-on");
    setTimeout(()=>{
    containerstatuson.classList.add("animation-fade-of");
    },3600);
    setTimeout(()=>{
    containerstatuson.classList.add("hide");
    },4000);
        setTimeout(()=>{
        containercardbulat.classList.remove("hide");
        containercardbulat.classList.add("animation-fade-on");
    },4000);

} else{
    containerstatusof.classList.remove("hide");
    containerstatuson.classList.add("hide");
}

// Voting On dan Of

})

// Skeleton Loading

// click border warna berubah 

const gambarbulat1 = document.querySelector("#gambarbulat1");
const gambarbulat2 = document.querySelector("#gambarbulat2");

function ubahwarnaborder(gambarbulat1, gambarbulat2){
gambarbulat1.addEventListener("click", () =>{ 
    gambarbulat1.classList.remove("border-white");
    gambarbulat1.classList.add("border-purple");

if(gambarbulat1.classList.contains("border-purple")){
gambarbulat2.classList.remove("border-purple");
gambarbulat2.classList.add("border-white");
}

if(gambarbulat2.classList.contains("border-purple")){
gambarbulat1.classList.remove("border-purple");
gambarbulat1.classList.add("border-white");
}

})
}

ubahwarnaborder(gambarbulat1, gambarbulat2);
ubahwarnaborder(gambarbulat2, gambarbulat1);

// click border warna berubah 

// interaktif detail kandidat

const detailcontainer1 = document.querySelector("#detailcaloncontainer1");
const detailcontainer2 = document.querySelector("#detailcaloncontainer2");
const tomboltentang = document.querySelector("#tombol-tentang");
const tomboltentang2 = document.querySelector("#tombol-tentang2");
const tombolkontak = document.querySelector("#tombol-kontak");
const tombolkontak2 = document.querySelector("#tombol-kontak2");
const containertentang = document.querySelector("#container-tentang");
const containertentang2 = document.querySelector("#container-tentang2");
const containerkontak = document.querySelector("#container-kontak");
const containerkontak2 = document.querySelector("#container-kontak2");
const btnvotesekarang = document.querySelector("#btnvotesekarang");
const vote = document.querySelectorAll(".vote");

function tampilkanpopupdetail(btn, gambarbulat1, gambarbulat2, detailcontainer1, detailcontainer2,navawal){
    btn.addEventListener("click", ()=>{
        if(gambarbulat1.classList.contains("border-purple")){
         detailcontainer1.classList.remove("hide");

                 if(!detailcontainer1.classList.contains("hide") || detailcontainer2.classList.contains("hide")){
            navawal.classList.add("hide");
        }
        }
        else if(gambarbulat2.classList.contains("border-purple")){
         detailcontainer2.classList.remove("hide");

                 if(!detailcontainer1.classList.contains("hide") || !detailcontainer2.classList.contains("hide")){
            navawal.classList.add("hide"); console.log("berhasil");
        }
        }
    })
}

tampilkanpopupdetail(btnvotesekarang, gambarbulat1, gambarbulat2, detailcontainer1, detailcontainer2, navawal);

function tampiltekskontak(container1, container2,btn1,btn2){
    btn2.addEventListener("click", () =>{
        container1.classList.add("hide");
        container2.classList.remove("hide");
        
    btn2.classList.remove("text-white")
    btn2.classList.add("border-b-3", "border-purple", "text-purple");

    if(btn2.classList.contains("border-b-3")){
                btn1.classList.remove("border-b-3", "text-purple");
        btn1.classList.add("text-white");
    }
    })

    btn1.addEventListener("click", () =>{
        container2.classList.add("hide");
        container1.classList.remove("hide");
    
    btn1.classList.remove("text-white")
    btn1.classList.add("border-b-3", "border-purple", "text-purple");

    if(btn1.classList.contains("border-b-3")){
                btn2.classList.remove("border-b-3", "text-purple");
        btn2.classList.add("text-white");
    }
    })
}

tampiltekskontak(containertentang, containerkontak, tomboltentang, tombolkontak);
tampiltekskontak(containertentang2, containerkontak2, tomboltentang2, tombolkontak2); 

const tombolkembali = document.querySelector("#tombol-kembali");
const tombolkembali2 = document.querySelector("#tombol-kembali2");

function tutupdetail(tombolkembali, container, navawal){
    tombolkembali.addEventListener("click",()=>{
        container.classList.add("hide");
        navawal.classList.remove("hide");
    })
}

tutupdetail(tombolkembali, detailcontainer1, navawal);
tutupdetail(tombolkembali2, detailcontainer2, navawal);


    let sudahvote = false;
    const notifberhasil = document.querySelector("#notifberhasil");
    const notifgagal = document.querySelector("#notifgagal");

vote.forEach((tombolvote)=>{
tombolvote.addEventListener("click", ()=>{

if(sudahvote === false){

    notifberhasil.classList.remove("hide");
    notifberhasil.classList.add("animation-fade-on");

    setTimeout(()=>{
        notifberhasil.classList.add("animation-fade-of")
    },2000)
    setTimeout(()=>{
        notifberhasil.classList.add("hide")
    },2400);

 sudahvote = true;
}

    else{
    notifgagal.classList.remove("hide")
    notifgagal.classList.add("animation-fade-on");

    setTimeout(()=>{
        notifgagal.classList.add("animation-fade-of")
    },2000)
    setTimeout(()=>{
        notifgagal.classList.add("hide")
        notifgagal.classList.remove("animation-fade-of")
    },2400);

    notifberhasil.classList.add("hide");
    }

})
})

// interaktif detail kandidat


// Textcontent Notif Tanggal

const notiftanggal = document.querySelector("#notiftanggal");
const notiftanggalgagal = document.querySelector("#notiftanggalgagal");

notiftanggal.textContent = `${tanggalsekarang.getDate()}-${tanggalsekarang.getMonth()}-${tanggalsekarang.getFullYear()}`;
notiftanggalgagal.textContent = `${tanggalsekarang.getDate()}-${tanggalsekarang.getMonth()}-${tanggalsekarang.getFullYear()}`;

// Textcontent Notif Tanggal