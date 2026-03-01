import { describe, it, expect } from "vitest"
import * as allDcDenom from "../src/allDcDenom"

describe("allDcDenom", () => {
    it("should export initAllDcDenom", () => {
        expect(allDcDenom.initAllDcDenom).toBeTypeOf("function")
    })

    it("should export exportAllDcDenomToExcel", () => {
        expect(allDcDenom.exportAllDcDenomToExcel).toBeTypeOf("function")
    })
})
