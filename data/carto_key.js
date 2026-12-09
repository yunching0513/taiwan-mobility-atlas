// CARTO Basemaps API key（底圖金鑰）
//
// 自2026-09-25起，basemaps.cartocdn.com的圖磚必須帶 ?key=，否則只會回傳
// 「API KEY REQUIRED」的空白圖磚。非商業用途（研究、教學、非營利）每月
// 500萬次圖磚請求內免費。
//
// 取得方式：到 https://www.carto.com/basemaps/apikey/ 填e-mail，金鑰會寄到信箱。
// 這把金鑰和Google Maps金鑰一樣，本來就會出現在瀏覽器端；請在
// Basemaps dashboard（dashboard.basemaps.carto.com）把它限制在這些host：
//     yunching0513.github.io
//     visionzerotaiwan.github.io
//     localhost
// （host比對是完全相符；金鑰大小寫不可更動。）
//
// 留空時：自動退回OpenStreetMap標準圖磚，地圖仍可使用，只是樣式不同。
window.CARTO_KEY = '';

// cartoTiles('light_nolabels') → 給L.tileLayer用的圖磚網址
(function () {
  var OSM = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  var BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  window.cartoTiles = function (style) {
    var key = (window.CARTO_KEY || '').trim();
    if (key) {
      return 'https://{s}.basemaps.cartocdn.com/' + style + '/{z}/{x}/{y}{r}.png?key=' + encodeURIComponent(key);
    }
    // 無金鑰：純標籤圖層改為透明（OSM底圖已含標籤），其餘改用OSM
    return /only_labels/.test(style) ? BLANK : OSM;
  };
})();
