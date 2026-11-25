import {loading_} from "./loading/module.js";
/** @typedef {import("node:module").RegisterHooksOptions} RegisterHooksOptions */
/** @satisfies {RegisterHooksOptions} */
export const optionsOfLoadingTypescriptHook = /** @type {const} */ ({
	load: loading_.load,
});
