// 不同單位的活動設定：網址加上 ?e=代號 就會換成該單位的標題
// 例如 card.html?e=star、index.html?e=star
(function () {
  var EVENTS = {
    "default": { name: "捌參咖啡聖誕歲末趴", monopoly: true, draw: true },
    "star":    { name: "星悅美學牙醫診所",   monopoly: false, draw: false },
  };
  var params = new URLSearchParams(location.search);
  var id = EVENTS[params.get("e")] ? params.get("e") : "default";
  var ev = EVENTS[id];
  window.EV = {
    id: id,
    name: ev.name,
    spaced: Array.from(ev.name).join(" "),   // 副標題用的字距版
    monopoly: ev.monopoly,
    draw: ev.draw,
    query: id === "default" ? "" : "?e=" + id, // 連到其他頁面時帶上
    prefix: id === "default" ? "" : id + "-",  // 各活動分開存資料，互不影響
    // 網址有 ?reset 時回傳 true，並把 reset 從網址拿掉（保留 ?e=）
    takeReset: function () {
      if (!params.has("reset")) return false;
      params.delete("reset");
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
      return true;
    },
  };
})();
