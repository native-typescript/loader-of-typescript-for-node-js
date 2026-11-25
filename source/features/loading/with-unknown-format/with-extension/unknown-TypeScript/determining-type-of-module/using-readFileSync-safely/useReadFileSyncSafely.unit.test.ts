import {useReadFileSyncSafely} from "./useReadFileSyncSafely.js";
import {expect} from "expect";
import {mkdtempSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {describe, it} from "node:test";
await describe(`useReadFileSyncSafely`, async function executeTests(): Promise<void> {
	await it(`returns null for a path that does not exist`, async function returnsNullForAPathThatDoesNotExist(): Promise<void> {
		const path: string = join(
			mkdtempSync(join(tmpdir(), `loader-`)),
			`does-not-exist.txt`,
		);
		expect(useReadFileSyncSafely(path)).toBe(null);
		return;
	});
	await it(`reads the content of an existing file`, async function readsTheContentOfAnExistingFile(): Promise<void> {
		const directory: string = mkdtempSync(join(tmpdir(), `loader-`));
		const path: string = join(directory, `file.txt`);
		writeFileSync(path, `content`);
		expect(useReadFileSyncSafely(path)?.toString()).toBe(`content`);
		return;
	});
	return;
});
