import {extractingExtensionFromUrl_} from "./extracting-extension-from-url/module.js";
import {withExtension_} from "./with-extension/module.js";
/** @typedef {import("node:module").LoadFnOutput} LoadFnOutput */
/** @typedef {import("node:module").LoadHookContext} LoadHookContext */
/**
 * @typedef {(
 * 	urlInNextLoad: string,
 * 	contextInNextLoad?: Partial<LoadHookContext>,
 * ) => LoadFnOutput} NextLoad
 */
/** @returns {LoadFnOutput} */
export function loadWithUnknownFormat(
	/** @type {string} */
	url,
	/** @type {LoadHookContext} */
	context,
	/** @type {NextLoad} */
	nextLoad,
) {
	const extensionOfUrl =
		extractingExtensionFromUrl_.extractExtensionFromUrl(url);
	if (extensionOfUrl === null) {
		const output = nextLoad(url, context);
		return output;
	} else {
		const output = withExtension_.loadWithExtension(
			url,
			context,
			nextLoad,
			extensionOfUrl,
		);
		return output;
	}
}
