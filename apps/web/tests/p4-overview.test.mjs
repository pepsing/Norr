import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
});
let P4OverviewView;
let defaultAppearance;
try {
  ({ P4OverviewView } = await server.ssrLoadModule("/src/components/P4Overview.tsx"));
  ({ defaultAppearance } = await server.ssrLoadModule("/src/vehicle-catalog.ts"));
} finally {
  await server.close();
}

function renderHome(state) {
  return renderToStaticMarkup(createElement(P4OverviewView, {
    appearance: defaultAppearance("polestar-4"),
    range: "320", unit: "km", battery: 80, outside: "18 °C", inside: "22 °C",
    locked: true, trunkUnlocked: false, tailgateOpen: false,
    climate: "22 °C", climateOn: false, air: 5, cleaning: "净化已停止", cleaningActive: false,
    limit: "当前设定 90%", ...state,
  }));
}

function highlightedButtons(state) {
  const html = renderHome(state);
  return Array.from(html.matchAll(/<button [^>]*data-active="true"[^>]*>(.*?)<\/button>/g),
    ([, content]) => content.replace(/<[^>]+>/g, " ").trim().split(/\s/)[0]);
}

test("P4 home highlights only the controls with an active vehicle state", () => {
  assert.deepEqual(highlightedButtons({ locked: false }), ["车锁"]);
  assert.deepEqual(highlightedButtons({ climateOn: true }), ["空调", "空调设置"]);
  assert.deepEqual(highlightedButtons({ cleaningActive: true, cleaning: "净化中" }), ["空气净化"]);
  assert.deepEqual(highlightedButtons({ trunkUnlocked: true }), ["尾门"]);
  assert.deepEqual(highlightedButtons({ tailgateOpen: true }), ["尾门"]);
  assert.deepEqual(highlightedButtons({ locked: null, climate: "状态未知", cleaning: "净化状态未知" }), []);
  assert.deepEqual(highlightedButtons({}), []);
});

test("P4 tailgate reports an unlock separately from an open position", () => {
  assert.match(renderHome({ trunkUnlocked: true }), /aria-label="尾门，已解锁"/);
  assert.match(renderHome({ trunkUnlocked: true, tailgateOpen: true }), /aria-label="尾门，已打开"/);
});
