const menubtn = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");

menubtn.addEventListener("click", () =>{
    menubtn.classList.toggle("active");
    navigation.classList.toggle("active");
});
//Navigation in javascript videos slider//

const btn = document.querySelectorAll(".nav-btn");

var sliderNav = function(manual){
    btn.forEach((btn) =>{
        btn.classList.remove("active");
    });
    btn[manual].classList.add("active");
}
btn.forEach((btn, i) =>{
    btn.addEventListener("click", () =>{
        sliderNav(i);
    });
});