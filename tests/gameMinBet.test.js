import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("58-toolkit", () => ({
    excel: {
        getExcel: vi.fn(() => []),
    }
}))

import { initGameMinBet, gameMinBetMap } from "../src/gameMinBet"
import { excel } from "58-toolkit"

describe("gameMinBet", () => {
    beforeEach(() => {
        gameMinBetMap.clear()
        vi.clearAllMocks()
    })

    it("should initialize gameMinBetMap", () => {
        const mockData = [
            ["gameId", "other", "Name", "MinBet"],
            ["G1", "", "Game 1", 10],
            ["G2", "", "Game 2", 20],
        ]
        vi.mocked(excel.getExcel).mockReturnValue(mockData)

        initGameMinBet()

        expect(gameMinBetMap.size).toBe(2)
        expect(gameMinBetMap.get("G1")).toEqual({
            gameId: "G1",
            name: "Game 1",
            minBet: 10,
        })
    })
})
