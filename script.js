function gantiHalaman(id) {
  // sembunyikan semua halaman
  document.querySelectorAll(".halaman").forEach(el => el.classList.remove("aktif"));

  // tampilkan halaman sesuai id
  document.getElementById(id).classList.add("aktif");

  // scroll ke atas biar rapi
  window.scrollTo({ top: 0, behavior: "smooth" });
}
