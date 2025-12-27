const menuBtn = document.querySelector('.menu');
const navMenu = document.querySelector('.nav-links');

menuBtn.onclick = () => {
    navMenu.classList.toggle("active");
}
function openContact() {
  document.getElementById("contactModal").style.display = "block";
}

function closeContact() {
  document.getElementById("contactModal").style.display = "none";
}