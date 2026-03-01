import { describe, it, expect, vi, beforeEach } from "vitest"

// Mock 58-toolkit using a factory
vi.mock("58-toolkit", () => {
    return {
        excel: {
            getExcel: vi.fn(),
            writeMultiplePagesExcel: vi.fn(),
        },
        data: {
            denomIndexToDenomString: vi.fn(),
            denomIndexListStringToDefaultDenomString: vi.fn(),
            mergeSortArray: vi.fn(),
        },
        convert: {
            convertDenomListStringToExcelDenomList: vi.fn(),
            convertExcelToDenomList: vi.fn(),
            convertExcelToDenomString: vi.fn(),
        },
        helpers: {
            isNumber: vi.fn(),
        },
        file: {
            emptyDir: vi.fn(),
        }
    }
})

// Then import the source and the mocked kit
import { initHallName, hallNameMap } from "../src/hallName"
import { excel } from "58-toolkit"

describe("hallName", () => {
    beforeEach(() => {
        hallNameMap.clear()
        vi.clearAllMocks()
    })

    it("should correctly initialize hallNameMap and pathList", () => {
        const mockData = [
            ["Cid", "UserName", "NickName", "nickName", "", "", "", "", "", "", "UpId", "", "", "", "", "", "", "", "", "", "", "State", "", "", "", "", "", "", "", "", "", "", "", "DC"],
            ["1", "user1", "nick1", "nick1", "", "", "", "", "", "", "-1", "", "", "", "", "", "", "", "", "", "", "active", "", "", "", "", "", "", "", "", "", "", "", "DC1"],
            ["2", "user2", "nick2", "nick2", "", "", "", "", "", "", "1", "", "", "", "", "", "", "", "", "", "", "active", "", "", "", "", "", "", "", "", "", "", "", "DC2"],
            ["3", "user3", "nick3", "nick3", "", "", "", "", "", "", "2", "", "", "", "", "", "", "", "", "", "", "active", "", "", "", "", "", "", "", "", "", "", "", "DC3"],
        ]

        vi.mocked(excel.getExcel).mockReturnValue(mockData)

        initHallName()

        expect(hallNameMap.size).toBe(3)
        expect(hallNameMap.get("1").dc).toBe("DC1")
        expect(hallNameMap.get("3").pathList).toEqual(["DC2"])
    })
})
