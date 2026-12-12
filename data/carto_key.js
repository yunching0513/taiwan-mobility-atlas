// 地圖底圖設定（所有地圖頁共用）
//
// 預設底圖：內政部國土測繪中心「臺灣通用電子地圖」WMTS圖磚。
//   免金鑰、免費，依政府資料開放授權條款使用，需標示來源「內政部國土測繪中心」。
//   簡潔 light_nolabels      → EMAP01（灰階，已含地名，不需另疊標籤層）
//   道路 rastertiles/voyager → EMAP（彩色）
//   衛星上的路名標註          → EMAP2（套疊用）
//   國土測繪中心只涵蓋台澎金馬；國外範圍（international.html，傳入region='world'）
//   改用OpenStreetMap標準圖磚。
//
// 為什麼不用CARTO：自2026-09-25起，basemaps.cartocdn.com的圖磚必須帶 ?key=，
// 否則只回傳「API KEY REQUIRED」浮水印圖磚。
// 若日後仍想用CARTO樣式，可在下面填入CARTO Basemaps金鑰（金鑰會出現在瀏覽器端，
// 請在dashboard.basemaps.carto.com限制host為yunching0513.github.io、
// visionzerotaiwan.github.io、localhost）。留空就使用上述免金鑰底圖。
window.CARTO_KEY = '';

(function () {
  var NLSC = 'https://wmts.nlsc.gov.tw/wmts/{layer}/default/GoogleMapsCompatible/{z}/{y}/{x}';
  var OSM = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  var BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  var NLSC_LAYER = {
    'light_nolabels': 'EMAP01',
    'rastertiles/voyager': 'EMAP',
    'rastertiles/voyager_only_labels': 'EMAP2'
  };

  function key() { return (window.CARTO_KEY || '').trim(); }

  // cartoTiles('light_nolabels') → 給L.tileLayer用的圖磚網址
  // cartoTiles('light_nolabels', 'world') → 國外範圍用
  window.cartoTiles = function (style, region) {
    if (key()) {
      return 'https://{s}.basemaps.cartocdn.com/' + style + '/{z}/{x}/{y}{r}.png?key=' + encodeURIComponent(key());
    }
    if (region === 'world') {
      return /only_labels/.test(style) ? BLANK : OSM;
    }
    var layer = NLSC_LAYER[style];
    // 純標籤圖層：灰階底圖已含地名，改為透明
    return layer ? NLSC.replace('{layer}', layer) : BLANK;
  };

  // basemapAttribution('light_nolabels') → 對應底圖的來源標示
  window.basemapAttribution = function (style, region) {
    if (key()) return '&copy; OpenStreetMap contributors &copy; CARTO';
    if (region === 'world') return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    return '&copy; <a href="https://maps.nlsc.gov.tw/">內政部國土測繪中心</a>';
  };
})();
