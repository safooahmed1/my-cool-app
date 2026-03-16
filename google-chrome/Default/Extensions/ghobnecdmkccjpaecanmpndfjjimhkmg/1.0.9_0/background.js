chrome.action.onClicked.addListener((tab) => {
  const urlObj = getDomain(tab.url);
  const { domain, tld } = urlObj;
  const action_url = "translate.google";
  if (domain !== action_url) {
    chrome.storage.local.get({ tld: "com" }, (res) => {
      let tmpTLD = "." + res.tld + "/";
      chrome.tabs.create({ url: "https://translate.google" + tmpTLD });
    });
    return null;
  } else {
    chrome.storage.local.set({ tld: tld });
  }

  getDarkModeValue().then((isDarkMode) => changeMode(isDarkMode));
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.text === "darkMode") {
    getDarkModeValue().then((isDarkMode) => changeMode(isDarkMode));
  } else if (msg.text === "updateMode") {
    getDarkModeValue().then((isDarkMode) => changeMode(isDarkMode, false));
  } else if (msg.text === "updateBtnBackground") {
    getDarkModeValue().then((isDarkMode) => updateBtnBackground(isDarkMode));
  }
});

function changeMode(isDarkMode = 0, alterIsDarkMode = true) {
  isDarkMode = parseInt(isDarkMode);

  if (alterIsDarkMode) {
    isDarkMode = (isDarkMode + 1) % 2;
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!isDarkMode) {
      chrome.scripting.removeCSS({
        target: { tabId: tabs[0]?.id },
        files: ["./darkmode.css"],
      });
    } else {
      chrome.scripting.insertCSS({
        target: { tabId: tabs[0]?.id },
        files: ["./darkmode.css"],
      });
    }

    chrome.storage.local.set({ isDarkMode: isDarkMode });
  });
  updateBtnBackground(isDarkMode);
}

function updateBtnBackground(isDarkMode) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0]?.id, {
      text: "updateBtnBackground",
      isDarkMode: isDarkMode,
    });
  });
}

function getDarkModeValue() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get({ isDarkMode: 0 }, (res) => {
      resolve(res.isDarkMode);
    });
  });
}

function getDomain(url) {
  var prefix = /^https?:\/\//i;
  var domain = /^[^\/:]+/;
  // remove any prefix
  url = url.toString().replace(prefix, "");
  // assume any URL that starts with a / is on the current page's domain
  if (url.charAt(0) === "/") {
    url = window.location.hostname + url;
  }
  // now extract just the domain
  var match = url.match(domain);
  if (match) {
    let domain = match[0].split(".").slice(0, 2).join(".");
    let tld = match[0].split(".").slice(2).join(".");
    return { domain, tld };
  }
  return null;
}
