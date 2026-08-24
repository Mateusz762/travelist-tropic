const menubtn = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");

menubtn.addEventListener("click", () =>{
    menubtn.classList.toggle("active");
    navigation.classList.toggle("active");
});
//Navigation in javascript videos slider//

const btn = document.querySelectorAll(".nav-btn");
const slide = document.querySelectorAll(".video-slide");
const content = document.querySelectorAll(".content");

var sliderNav = function(manual){
   btn.forEach((btn) =>{
    btn.classList.remove("active");
   });
    
   slide.forEach((slide) =>{
    slide.classList.remove("active");
   });

    content.forEach((content) =>{
    content.classList.remove("active");
   });
    
    btn[manual].classList.add("active");
    slide[manual].classList.add("active");
    content[manual].classList.add("active");

}
btn.forEach((btn, i) =>{
    btn.addEventListener("click", () =>{
        sliderNav(i);
    });
});