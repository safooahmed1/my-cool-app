chrome.runtime.sendMessage({ text: "updateMode" });

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", afterWindowLoaded);
} else {
  afterWindowLoaded();
}

let btn;
function afterWindowLoaded() {
  btn = document.createElement("div");
  btn.id = "darkModeToggleBtn";
  btn.title = "Toggle Dark Mode";

  btn.addEventListener("click", () => {
    btn.classList.add("jello");
    chrome.runtime.sendMessage({ text: "darkMode" }, () => {
      setTimeout(() => {
        btn.classList.remove("jello");
      }, 1000);
    });
  });

  document.querySelector("header > div:nth-child(2)").prepend(btn);
  chrome.runtime.sendMessage({ text: "updateBtnBackground" });
}

chrome.runtime.onMessage.addListener((msg) => {
  if ((msg.text = "updateBtnBackground")) {
    let isDarkMode = msg.isDarkMode;
    let imageURL;
    if (isDarkMode) {
      imageURL = chrome.runtime.getURL("./images/moon-solid.svg");
    } else {
      imageURL = chrome.runtime.getURL("./images/sun-solid.svg");
    }
    btn.style.backgroundImage = `url("${imageURL}")`;
  }
});
