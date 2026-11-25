import {typescript_} from "../../TypeScript/module.js";
import {unknownTypescript_} from "./unknown-TypeScript/module.js";
/** @typedef {import("node:module").LoadFnOutput} LoadFnOutput */
/** @typedef {import("node:module").LoadHookContext} LoadHookContext */
/**
 * @typedef {(
 * 	urlInNextLoad: string,
 * 	contextInNextLoad?: Partial<LoadHookContext>,
 * ) => LoadFnOutput} NextLoad
 */
/** @returns {LoadFnOutput} */
export function loadWithExtension(
	/** @type {string} */
	url,
	/** @type {LoadHookContext} */
	context,
	/** @type {NextLoad} */
	nextLoad,
	/** @type {string} */
	extensionOfUrl,
) {
	switch (extensionOfUrl) {
		case `cts`: {
			const output = typescript_.commonjs_.loadCommonjsTypescript(
				url,
				context,
				nextLoad,
			);
			return output;
		}
		case `mts`: {
			const output = typescript_.module_.loadModuleTypescript(
				url,
				context,
				nextLoad,
			);
			return output;
		}
		case `ts`: {
			const output = unknownTypescript_.loadUnknownTypescript(
				url,
				context,
				nextLoad,
			);
			return output;
		}
		default: {
			const output = nextLoad(url, context);
			return output;
		}
	}
}
