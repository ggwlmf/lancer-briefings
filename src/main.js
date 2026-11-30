import { createApp } from "vue";
import App from "./App.vue";

import Oruga from "@oruga-ui/oruga-next";
import "@oruga-ui/oruga-next/dist/oruga.min.css";

import "@mdi/font/css/materialdesignicons.css";

import "@/assets/styles/_reset.css";
import "@/assets/styles/_base.css";
import "@/assets/styles/_glyphs.css";
import "@/assets/styles/_animations.css";

import router from "./router";

createApp(App).use(router).use(Oruga).mount("#app");
// TODO: Introduce eslint with vue3 + typescript support

// ---------------------------------------------------------------------------
// Fit to window
// The layout is designed for 1920x1080. When the page is shown in a smaller
// frame (for example the Inline Webviewer window in Foundry VTT), shrink the
// whole page so nothing is cut off.
//   (default)  scale automatically to the window size, never above 100%
//   ?fit=60    force a fixed scale of 60%
//   ?fit=off   turn scaling off
// ---------------------------------------------------------------------------
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

function getFitScale() {
	const param = new URLSearchParams(window.location.search).get("fit");
	if (param === "off") return 1;
	const manual = parseFloat(param);
	if (!Number.isNaN(manual) && manual > 0) return manual / 100;
	return Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT, 1);
}

function applyFit() {
	const app = document.getElementById("app");
	if (!app) return;
	const wrapper = app.querySelector(".page-wrapper");
	const scale = getFitScale();

	if (scale === 1) {
		app.style.zoom = "";
		app.style.minHeight = "";
		if (wrapper) wrapper.style.height = "";
		document.body.style.minHeight = "";
		return;
	}

	app.style.zoom = String(scale);
	app.style.minHeight = "0";
	// .page-wrapper uses height: 100vh; use the design height so it scales with the page.
	if (wrapper) wrapper.style.height = `${DESIGN_HEIGHT}px`;
	// Keep the animated background (attached to body) covering the whole frame.
	document.body.style.minHeight = "100vh";
}

applyFit();
window.addEventListener("resize", applyFit);
