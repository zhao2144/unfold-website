console.log('Happy developing ✨')
const exhibitionButton = document.querySelector("#exhibition-button");
const expandingNote = document.querySelector(".expanding-note");
const exhibitionPage = document.querySelector(".exhibition-page");
const homePage = document.querySelector(".home-page");

exhibitionButton.addEventListener("click", function () {
    homePage.classList.add("hide");
    exhibitionPage.classList.add("active");
    expandingNote.classList.add("active");
});