import "@testing-library/jest-dom";
import "fake-indexeddb/auto";
import { TextDecoder, TextEncoder } from "util";

if (typeof globalThis.structuredClone === "undefined") {
	globalThis.structuredClone = <T>(value: T): T =>
		JSON.parse(JSON.stringify(value)) as T;
}

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as typeof global.TextDecoder;
