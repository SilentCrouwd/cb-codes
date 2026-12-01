// Mobiles Menü schließen, sobald ein Link darin angetippt wird
const menu = document.getElementById("menu-mobil");

menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.hidePopover();
});
