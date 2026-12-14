const discordBtn = document.getElementById("copy-discord");
const toast = document.getElementById("toast");

if (discordBtn) {
  discordBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("@iicipher").then(() => {
      if (toast) {
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 3000);
      }
    });
  });
}