document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.querySelector(".search img");
  const searchInput = document.querySelector(".search__input");

  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchInput.classList.toggle("active");
    if (searchInput.classList.contains("active")) {
      searchInput.focus();
    }
  });
});


const burger = document.querySelector(".burger__menu");
const menuList = document.querySelector(".menu__list");

burger.addEventListener("click", () =>{
  menuList.classList.toggle('show');
})
