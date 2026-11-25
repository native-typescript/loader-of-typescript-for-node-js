import {loadTypescript} from "./loadTypescript.js";
import {expect} from "expect";
import type {LoadFnOutput} from "node:module";
import {describe, it} from "node:test";
await describe(`loadTypescript`, async function executeTests(): Promise<void> {
	await it(`strips TypeScript types and uses the output format`, async function stripsTypescriptTypesAndUsesTheOutputFormat(): Promise<void> {
		const output: LoadFnOutput = loadTypescript(
			{output: `module`, reformattedContext: `module-typescript`},
			`file:///example.ts`,
			{conditions: [], format: null, importAttributes: {}},
			function nextLoad(): LoadFnOutput {
				return {format: `module-typescript`, source: `const x: number = 1;`};
			},
		);
		expect(output.format).toBe(`module`);
		expect(output.source).toBe(`const x         = 1;`);
		return;
	});
	await it(`passes the output through when the source is undefined`, async function passesTheOutputThroughWhenTheSourceIsUndefined(): Promise<void> {
		const output: LoadFnOutput = loadTypescript(
			{output: `commonjs`, reformattedContext: `commonjs-typescript`},
			`file:///example.ts`,
			{conditions: [], format: null, importAttributes: {}},
			function nextLoad(): LoadFnOutput {
				return {format: `commonjs-typescript`};
			},
		);
		expect(output.format).toBe(`commonjs-typescript`);
		expect(output.source).toBe(undefined);
		return;
	});
	return;
});
