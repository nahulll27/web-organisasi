function showMessage() {
  let modal = new bootstrap.Modal(document.getElementById("infoModal"));

  modal.show();
}

function toggleDivisi(id) {
  let divisi = document.getElementById(id);

  if (divisi.style.display === "none") {
    divisi.style.display = "block";
    divisi.style.animation = "fadeIn 0.5s ease";
  } else {
    divisi.style.display = "none";
  }
}

/* animasi card saat halaman dibuka */
window.addEventListener("load", function () {
  let cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 200);
  });
});
