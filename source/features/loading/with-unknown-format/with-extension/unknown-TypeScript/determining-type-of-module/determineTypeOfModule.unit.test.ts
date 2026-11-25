import {determineTypeOfModule} from "./determineTypeOfModule.js";
import {expect} from "expect";
import {mkdtempSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {describe, it} from "node:test";
import {pathToFileURL} from "node:url";
await describe(`determineTypeOfModule`, async function executeTests(): Promise<void> {
	await it(`returns commonjs when no package.json is found`, async function returnsCommonjsWhenNoPackageJsonIsFound(): Promise<void> {
		const directory: string = mkdtempSync(join(tmpdir(), `loader-`));
		const url: string = pathToFileURL(join(directory, `example.ts`)).href;
		expect(determineTypeOfModule(url)).toBe(`commonjs`);
		return;
	});
	await it(`returns module when package.json declares a module type`, async function returnsModuleWhenPackageJsonDeclaresAModuleType(): Promise<void> {
		const directory: string = mkdtempSync(join(tmpdir(), `loader-`));
		writeFileSync(join(directory, `package.json`), `{"type": "module"}`);
		const url: string = pathToFileURL(join(directory, `example.ts`)).href;
		expect(determineTypeOfModule(url)).toBe(`module`);
		return;
	});
	await it(`returns commonjs when package.json does not declare a type`, async function returnsCommonjsWhenPackageJsonDoesNotDeclareAType(): Promise<void> {
		const directory: string = mkdtempSync(join(tmpdir(), `loader-`));
		writeFileSync(join(directory, `package.json`), `{}`);
		const url: string = pathToFileURL(join(directory, `example.ts`)).href;
		expect(determineTypeOfModule(url)).toBe(`commonjs`);
		return;
	});
	return;
});
