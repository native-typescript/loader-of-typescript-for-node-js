import {withKnownFormat_} from "./with-known-format/module.js";
import {withUnknownFormat_} from "./with-unknown-format/module.js";
/** @typedef {import("node:module").LoadFnOutput} LoadFnOutput */
/** @typedef {import("node:module").LoadHookContext} LoadHookContext */
/**
 * @typedef {(
 * 	urlInNextLoad: string,
 * 	contextInNextLoad?: Partial<LoadHookContext>,
 * ) => LoadFnOutput} NextLoad
 */
/** @returns {LoadFnOutput} */
export function load(
	/** @type {string} */
	url,
	/** @type {LoadHookContext} */
	context,
	/** @type {NextLoad} */
	nextLoad,
) {
	if (typeof context.format === `string`) {
		const output = withKnownFormat_.loadWithKnownFormat(
			url,
			context,
			nextLoad,
			context.format,
		);
		return output;
	} else {
		const output = withUnknownFormat_.loadWithUnknownFormat(
			url,
			context,
			nextLoad,
		);
		return output;
	}
}
