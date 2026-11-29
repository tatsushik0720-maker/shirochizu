// 地図の配色（候補）と、配色から MapLibre のスタイルを作る関数
// データは OpenFreeMap（OpenMapTiles の形式）。色は全部ここで決める
const PALETTES = [
  { id: "standard", name: "1 スタンダード", note: "地図アプリでよく見る明るい配色。白い道、黄色い幹線、緑の公園",
    land: "#f3f3f1", green: "#d9ecd0", park: "#c5e3bd", water: "#a9d4f5", bld: "#e6e6e3", bldLine: "#d6d6d2", bld3: "#dcdcd8",
    road: "#ffffff", cas: "#d9d9d6", major: "#fde9a8", majorCas: "#eccf73", hwy: "#f9c96b", hwyCas: "#e0a63a",
    path: "#c9c2b4", rail: "#b7b7bd", boundary: "#b4a9c9", label: "#55595f", halo: "#ffffff", waterLabel: "#4b7fb0", line: "#d63209" },
  { id: "soft", name: "2 やわらか", note: "クリーム色の地面に淡い道。全体に色が薄く、歩いた線が目立つ",
    land: "#f7f4ee", green: "#e2edd6", park: "#d3e6c4", water: "#bcdcf2", bld: "#ece8df", bldLine: "#e0dacd", bld3: "#e6e1d6",
    road: "#ffffff", cas: "#e5dfd3", major: "#fbeecb", majorCas: "#ecd9a6", hwy: "#f7dba0", hwyCas: "#e3bf74",
    path: "#d6cdb9", rail: "#c9c4bb", boundary: "#c9bfae", label: "#6b655b", halo: "#fffdf8", waterLabel: "#5e8fb5", line: "#d63209" },
  { id: "mono", name: "3 モノクロ淡色", note: "白と灰色だけ。色は歩いた線にしか付かない",
    land: "#f4f4f4", green: "#ececec", park: "#e6e6e6", water: "#d6d9dc", bld: "#e9e9e9", bldLine: "#dcdcdc", bld3: "#e0e0e0",
    road: "#ffffff", cas: "#dedede", major: "#ffffff", majorCas: "#cfcfcf", hwy: "#fafafa", hwyCas: "#bdbdbd",
    path: "#cfcfcf", rail: "#bdbdbd", boundary: "#bdbdbd", label: "#6a6a6a", halo: "#ffffff", waterLabel: "#8a9198", line: "#d63209" },
  { id: "paper", name: "4 紙の地図", note: "生成りの紙に茶色の道。古い紙の地図帳のような落ち着き",
    land: "#f3ead7", green: "#dfe3c0", park: "#cfdaa9", water: "#b8d3d9", bld: "#e6d9bf", bldLine: "#d3c3a3", bld3: "#dccdae",
    road: "#fffaf0", cas: "#cdb994", major: "#f6dfa6", majorCas: "#c9a55f", hwy: "#eebf78", hwyCas: "#b9853a",
    path: "#b9a47c", rail: "#9c8b6e", boundary: "#a88f6a", label: "#5a4a33", halo: "#f8f0df", waterLabel: "#4f7f8a", line: "#c22a12" },
  { id: "mint", name: "5 ミント", note: "淡い緑を基調にした、公園や川がきれいに見える配色",
    land: "#eef5ef", green: "#cfe8d2", park: "#b7dfbd", water: "#a5d8e6", bld: "#dfeae2", bldLine: "#cddbd1", bld3: "#d5e2d9",
    road: "#ffffff", cas: "#cfdcd2", major: "#fdf0bf", majorCas: "#e3d08a", hwy: "#f8d98a", hwyCas: "#dcb655",
    path: "#b9cbbd", rail: "#a9b8ad", boundary: "#9fb3a5", label: "#4c5f52", halo: "#f8fcf9", waterLabel: "#3f8799", line: "#d63209" },
  { id: "bluegray", name: "6 ブルーグレー", note: "青みのある灰色。落ち着いていて、朱色の線がよく映える",
    land: "#e9edf1", green: "#d5e3da", park: "#c4dacd", water: "#9fc3e3", bld: "#dbe1e8", bldLine: "#c9d1db", bld3: "#d0d8e1",
    road: "#f9fbfd", cas: "#c6cfd9", major: "#ffffff", majorCas: "#aebccb", hwy: "#dfe9f5", hwyCas: "#8fa6c0",
    path: "#b4c0cd", rail: "#9aa7b6", boundary: "#93a2b4", label: "#46535f", halo: "#f4f7fa", waterLabel: "#3d6f9c", line: "#e0410f" },
  { id: "vivid", name: "7 はっきり", note: "色を濃くして区別をはっきり。屋外の明るい場所でも見やすい",
    land: "#f1efe9", green: "#bfe3ae", park: "#9fd68f", water: "#7fc1f2", bld: "#dcd8cf", bldLine: "#c4bfb3", bld3: "#d0cbc0",
    road: "#ffffff", cas: "#b9b5ab", major: "#ffe07a", majorCas: "#d9ad2a", hwy: "#ff9f5a", hwyCas: "#d46a1f",
    path: "#a79f8e", rail: "#7f7f88", boundary: "#8d7fb5", label: "#2f3338", halo: "#ffffff", waterLabel: "#1f66a8", line: "#c81e1e" },
  { id: "faint", name: "8 ほぼ白地図", note: "白地図のまま、道と水辺だけがうっすら見える。白地図の感じを残したい人向け",
    land: "#ffffff", green: "#f6f9f4", park: "#eef5ea", water: "#e3eef7", bld: "#f7f7f7", bldLine: "#eeeeee", bld3: "#f0f0f0",
    road: "#ffffff", cas: "#e4e4e4", major: "#ffffff", majorCas: "#d8d8d8", hwy: "#ffffff", hwyCas: "#cccccc",
    path: "#e2e2e2", rail: "#d9d9d9", boundary: "#dddddd", label: "#9a9a9a", halo: "#ffffff", waterLabel: "#a5b8c9", line: "#d63209" },
  { id: "night", name: "9 ナイト", note: "紺色の夜の地図。道は青灰色、幹線は少し明るい。夜でもまぶしくない",
    land: "#172030", green: "#1a2d2e", park: "#1c3a33", water: "#0e1622", bld: "#1e293b", bldLine: "#27344a", bld3: "#263247",
    road: "#33415a", cas: "#111a28", major: "#4a5d80", majorCas: "#111a28", hwy: "#6c7fa8", hwyCas: "#111a28",
    path: "#2e3a50", rail: "#465269", boundary: "#44526b", label: "#aab6cc", halo: "#172030", waterLabel: "#5d7fa8", line: "#ff5a2e" },
  { id: "ink", name: "10 ダーク墨", note: "黒と濃い灰色。画面のダーク表示に合い、線の色がいちばん強く出る",
    land: "#121214", green: "#16191a", park: "#182019", water: "#0a0f16", bld: "#1b1b1f", bldLine: "#26262b", bld3: "#24242a",
    road: "#34343a", cas: "#0c0c0e", major: "#4a4a52", majorCas: "#0c0c0e", hwy: "#62626c", hwyCas: "#0c0c0e",
    path: "#2a2a2f", rail: "#44444c", boundary: "#3c3c44", label: "#a9a9b0", halo: "#121214", waterLabel: "#56708c", line: "#ff5a2e" },
];

const GLYPHS = "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf";
const OMT = { type: "vector", url: "https://tiles.openfreemap.org/planet" };

// 配色 C から、下地の地図のレイヤーを作る。tilt が true なら建物を立体にする
function baseLayers(C, tilt) {
  const L = [];
  const src = "omt";
  const W = (stops, add) => ["interpolate", ["exponential", 1.6], ["zoom"]].concat(...stops.map(([z, w]) => [z, w + (add || 0)]));
  const cls = list => ["match", ["get", "class"], list, true, false];
  const name = ["coalesce", ["get", "name:ja"], ["get", "name"]];
  const text = (size, bold) => ({ "text-field": name, "text-font": [bold ? "Noto Sans Bold" : "Noto Sans Regular"], "text-size": size, "text-max-width": 8 });
  const tpaint = (color) => ({ "text-color": color || C.label, "text-halo-color": C.halo, "text-halo-width": 1.4 });

  L.push({ id: "land", type: "background", paint: { "background-color": C.land } });
  L.push({ id: "landcover", type: "fill", source: src, "source-layer": "landcover", filter: cls(["wood", "grass", "farmland"]), paint: { "fill-color": C.green, "fill-opacity": 0.7 } });
  L.push({ id: "landuse", type: "fill", source: src, "source-layer": "landuse", filter: cls(["cemetery", "stadium", "pitch", "playground", "track"]), paint: { "fill-color": C.park, "fill-opacity": 0.7 } });
  L.push({ id: "park", type: "fill", source: src, "source-layer": "park", paint: { "fill-color": C.park } });
  L.push({ id: "water", type: "fill", source: src, "source-layer": "water", paint: { "fill-color": C.water } });
  L.push({ id: "waterway", type: "line", source: src, "source-layer": "waterway", paint: { "line-color": C.water, "line-width": W([[8, 0.6], [14, 2], [18, 8]]) } });
  L.push({ id: "aeroway", type: "line", source: src, "source-layer": "aeroway", minzoom: 11, paint: { "line-color": C.cas, "line-width": W([[11, 1], [16, 12]]) } });
  if (!tilt) L.push({ id: "building", type: "fill", source: src, "source-layer": "building", minzoom: 14, paint: { "fill-color": C.bld, "fill-outline-color": C.bldLine } });

  const groups = [
    { id: "minor", cls: ["minor", "service", "track"], minzoom: 12, w: [[12, 0.5], [14, 2], [16, 6], [18, 14], [20, 28]], color: C.road, cas: C.cas },
    { id: "mid", cls: ["tertiary", "secondary"], minzoom: 9, w: [[9, 0.6], [12, 2], [14, 4], [16, 10], [18, 20], [20, 36]], color: C.road, cas: C.cas },
    { id: "major", cls: ["primary", "trunk"], minzoom: 6, w: [[6, 0.6], [10, 1.6], [12, 3], [14, 5.5], [16, 13], [18, 24], [20, 42]], color: C.major, cas: C.majorCas },
    { id: "hwy", cls: ["motorway"], minzoom: 5, w: [[5, 0.8], [10, 2], [12, 3.5], [14, 6], [16, 13], [18, 24], [20, 42]], color: C.hwy, cas: C.hwyCas },
  ];
  const lay = { "line-cap": "round", "line-join": "round" };
  L.push({ id: "path", type: "line", source: src, "source-layer": "transportation", minzoom: 14, filter: cls(["path", "pedestrian"]), layout: lay, paint: { "line-color": C.path, "line-width": W([[14, 0.8], [18, 3.5]]), "line-dasharray": [2, 1.6] } });
  for (const g of groups) L.push({ id: "cas-" + g.id, type: "line", source: src, "source-layer": "transportation", minzoom: Math.max(g.minzoom, 11), filter: cls(g.cls), layout: lay, paint: { "line-color": g.cas, "line-width": W(g.w, 1.6) } });
  for (const g of groups) L.push({ id: "road-" + g.id, type: "line", source: src, "source-layer": "transportation", minzoom: g.minzoom, filter: cls(g.cls), layout: lay, paint: { "line-color": g.color, "line-width": W(g.w) } });
  L.push({ id: "rail", type: "line", source: src, "source-layer": "transportation", minzoom: 10, filter: cls(["rail", "transit"]), paint: { "line-color": C.rail, "line-width": W([[10, 0.8], [14, 1.6], [18, 3.5]]) } });
  L.push({ id: "rail-dash", type: "line", source: src, "source-layer": "transportation", minzoom: 13, filter: cls(["rail"]), paint: { "line-color": C.land, "line-width": W([[13, 0.6], [18, 2]]), "line-dasharray": [3, 3] } });
  L.push({ id: "boundary", type: "line", source: src, "source-layer": "boundary", filter: ["<=", ["get", "admin_level"], 4], paint: { "line-color": C.boundary, "line-width": 1, "line-dasharray": [3, 2] } });
  if (tilt) L.push({ id: "building-3d", type: "fill-extrusion", source: src, "source-layer": "building", minzoom: 14, filter: ["!=", ["get", "hide_3d"], true],
    paint: { "fill-extrusion-color": C.bld3, "fill-extrusion-height": ["coalesce", ["get", "render_height"], 6], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0], "fill-extrusion-opacity": 0.92 } });
  return L;
}

// 文字のレイヤー（歩いた線より上に置く）
function labelLayers(C) {
  const src = "omt";
  const name = ["coalesce", ["get", "name:ja"], ["get", "name"]];
  const cls = list => ["match", ["get", "class"], list, true, false];
  const text = (size, bold) => ({ "text-field": name, "text-font": [bold ? "Noto Sans Bold" : "Noto Sans Regular"], "text-size": size, "text-max-width": 8 });
  const tp = color => ({ "text-color": color || C.label, "text-halo-color": C.halo, "text-halo-width": 1.4 });
  return [
    { id: "lb-water", type: "symbol", source: src, "source-layer": "water_name", minzoom: 9, layout: { ...text(12), "text-font": ["Noto Sans Italic"] }, paint: tp(C.waterLabel) },
    { id: "lb-road", type: "symbol", source: src, "source-layer": "transportation_name", minzoom: 14, layout: { ...text(11), "symbol-placement": "line", "symbol-spacing": 320 }, paint: tp() },
    { id: "lb-poi", type: "symbol", source: src, "source-layer": "poi", minzoom: 15.5, filter: ["<=", ["get", "rank"], 12], layout: text(11), paint: tp() },
    { id: "lb-station", type: "symbol", source: src, "source-layer": "poi", minzoom: 12, filter: cls(["railway"]), layout: { ...text(12, true), "text-padding": 4 }, paint: tp() },
    { id: "lb-hood", type: "symbol", source: src, "source-layer": "place", minzoom: 13, filter: cls(["suburb", "neighbourhood", "quarter"]), layout: text(12), paint: tp() },
    { id: "lb-village", type: "symbol", source: src, "source-layer": "place", minzoom: 10, filter: cls(["village", "hamlet"]), layout: text(12), paint: tp() },
    { id: "lb-town", type: "symbol", source: src, "source-layer": "place", minzoom: 7, filter: cls(["town"]), layout: text(["interpolate", ["linear"], ["zoom"], 7, 11, 14, 15], true), paint: tp() },
    { id: "lb-city", type: "symbol", source: src, "source-layer": "place", minzoom: 4, filter: cls(["city"]), layout: text(["interpolate", ["linear"], ["zoom"], 4, 11, 10, 15, 14, 19], true), paint: tp() },
    { id: "lb-state", type: "symbol", source: src, "source-layer": "place", minzoom: 4, maxzoom: 9, filter: cls(["state"]), layout: { ...text(11), "text-letter-spacing": 0.1 }, paint: tp() },
    { id: "lb-country", type: "symbol", source: src, "source-layer": "place", maxzoom: 6, filter: cls(["country"]), layout: text(13, true), paint: tp() },
  ];
}

// 歩いた線（見本）
function trackLayers(C) {
  const F = ["+", 1, ["*", 0.32, ["get", "l"]]];
  const width = add => ["interpolate", ["exponential", 2], ["zoom"], 10, ["+", ["*", 2, F], add], 14, ["+", ["*", 2, F], add], 16, ["+", ["*", 6.7, F], add], 16.4, ["+", ["*", 9, F], add], 22, ["+", ["*", 9, F], add]];
  const lay = { "line-cap": "round", "line-join": "round" };
  return [
    { id: "trk-case", type: "line", source: "tracks", layout: lay, paint: { "line-color": C.halo, "line-width": width(3), "line-opacity": 0.9 } },
    { id: "trk", type: "line", source: "tracks", layout: lay, paint: { "line-color": C.line, "line-width": width(0), "line-opacity": ["min", 1, ["+", 0.7, ["*", 0.1, ["get", "l"]]]] } },
  ];
}

function makePreviewStyle(C, tilt, tracks) {
  return {
    version: 8, glyphs: GLYPHS,
    sources: { omt: OMT, tracks: { type: "geojson", data: tracks } },
    layers: baseLayers(C, tilt).concat(trackLayers(C), labelLayers(C)),
  };
}
