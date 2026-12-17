import { Dn as createXYZ, En as Source, Hn as Layer, L as FullScreen, Mn as Map, _r as compose, br as toString, or as View, yr as create } from "./common.js";
//#region examples/offscreen-canvas.js
var worker = new Worker(new URL(
	/* @vite-ignore */
	"" + new URL("assets/offscreen-canvas.worker-DfzzwL_9.js", import.meta.url).href,
	"" + import.meta.url
), { type: "module" });
var canvas = document.createElement("canvas");
canvas.style.position = "absolute";
canvas.style.width = "100%";
canvas.style.height = "100%";
var renderedViewState;
var viewState;
function updateCanvasTransform() {
	if (!renderedViewState) return;
	const { center, resolution, rotation } = viewState;
	const dx = renderedViewState.center[0] - center[0];
	const dy = renderedViewState.center[1] - center[1];
	const scale = renderedViewState.resolution / resolution;
	const transform = compose(create(), (Math.cos(rotation) * dx + Math.sin(rotation) * dy) / resolution, (Math.sin(rotation) * dx - Math.cos(rotation) * dy) / resolution, scale, scale, rotation - renderedViewState.rotation, 0, 0);
	canvas.style.transform = toString(transform);
}
var map = new Map({
	layers: [new Layer({
		render: function(frameState) {
			viewState = frameState.viewState;
			updateCanvasTransform();
			worker.postMessage({
				action: "render",
				size: frameState.size,
				pixelRatio: frameState.pixelRatio,
				viewState: {
					center: viewState.center,
					resolution: viewState.resolution,
					rotation: viewState.rotation
				}
			});
			return canvas;
		},
		source: new Source({ attributions: ["<a href=\"https://www.maptiler.com/copyright/\" target=\"_blank\">© MapTiler</a>", "<a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\">© OpenStreetMap contributors</a>"] })
	})],
	target: "map",
	view: new View({
		resolutions: createXYZ({ tileSize: 512 }).getResolutions(),
		center: [0, 0],
		zoom: 2
	})
});
map.addControl(new FullScreen());
var pointerOutside = true;
map.getTargetElement().addEventListener("pointerleave", () => {
	pointerOutside = true;
	showInfo([]);
});
map.on("pointermove", function(evt) {
	if (evt.dragging) return;
	pointerOutside = false;
	worker.postMessage({
		action: "requestFeatures",
		pixel: evt.pixel
	});
});
worker.addEventListener("message", ({ data }) => {
	if (data.action === "loadImage") {
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.addEventListener("load", async () => {
			const imageBitmap = await createImageBitmap(image);
			worker.postMessage({
				action: "imageLoaded",
				image: imageBitmap,
				src: data.src
			}, [imageBitmap]);
		});
		image.src = data.src;
	} else if (data.action === "getFeatures") showInfo(data.features);
	else if (data.action === "rendered") {
		const imageData = data.imageData;
		canvas.width = imageData.width;
		canvas.height = imageData.height;
		canvas.getContext("2d").drawImage(imageData, 0, 0);
		renderedViewState = data.viewState;
		updateCanvasTransform();
	}
});
var info = document.getElementById("info");
function showInfo(propertiesFromFeatures) {
	if (propertiesFromFeatures.length == 0 || pointerOutside) {
		info.innerText = "";
		info.style.opacity = "0";
		return;
	}
	const properties = propertiesFromFeatures.map((e) => Object.keys(e).filter((key) => !key.includes(":")).reduce((newObj, currKey) => (newObj[currKey] = e[currKey], newObj), {}));
	info.innerText = JSON.stringify(properties, null, 2);
	info.style.opacity = "1";
}
//#endregion

//# sourceMappingURL=offscreen-canvas.js.map