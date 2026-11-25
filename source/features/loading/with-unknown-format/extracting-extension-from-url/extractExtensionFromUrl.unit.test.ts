import {extractExtensionFromUrl} from "./extractExtensionFromUrl.js";
import {expect} from "expect";
import {describe, it} from "node:test";
await describe(`extractExtensionFromUrl`, async function executeTests(): Promise<void> {
	await it(`extracts the extension of a TypeScript file`, async function extractsTheExtensionOfATypescriptFile(): Promise<void> {
		expect(extractExtensionFromUrl(`file:///example.ts`)).toBe(`ts`);
		return;
	});
	await it(`extracts the extension of a TypeScript module file`, async function extractsTheExtensionOfATypescriptModuleFile(): Promise<void> {
		expect(extractExtensionFromUrl(`file:///example.mts`)).toBe(`mts`);
		return;
	});
	await it(`returns null for a URL without an extension`, async function returnsNullForAUrlWithoutAnExtension(): Promise<void> {
		expect(extractExtensionFromUrl(`file:///example`)).toBe(null);
		return;
	});
	return;
});
