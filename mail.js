// The address is stored shifted by one character and is assembled only on click.
document.getElementById("mail").addEventListener("click", function () {
  const s = "qk/db/pzlpu.v/ddf/hA92:bevtubn.s";
  const a = [...s].reverse().map(c => String.fromCharCode(c.charCodeAt(0) - 1)).join("");
  const link = document.createElement("a");
  link.href = "mailto:" + a;
  link.textContent = a;
  this.replaceWith(link);
  link.focus();
});
