import {typescript_} from "../../../TypeScript/module.js";
import {determiningTypeOfModule_} from "./determining-type-of-module/module.js";
/** @typedef {import("node:module").LoadFnOutput} LoadFnOutput */
/** @typedef {import("node:module").LoadHookContext} LoadHookContext */
/**
 * @typedef {(
 * 	urlInNextLoad: string,
 * 	contextInNextLoad?: Partial<LoadHookContext>,
 * ) => LoadFnOutput} NextLoad
 */
/** @returns {LoadFnOutput} */
export function loadUnknownTypescript(
	/** @type {string} */
	url,
	/** @type {LoadHookContext} */
	context,
	/** @type {NextLoad} */
	nextLoad,
) {
	const typeOfModule = determiningTypeOfModule_.determineTypeOfModule(url);
	switch (typeOfModule) {
		case `commonjs`: {
			const output = typescript_.commonjs_.loadCommonjsTypescript(
				url,
				context,
				nextLoad,
			);
			return output;
		}
		case `module`: {
			const output = typescript_.module_.loadModuleTypescript(
				url,
				context,
				nextLoad,
			);
			return output;
		}
	}
}
