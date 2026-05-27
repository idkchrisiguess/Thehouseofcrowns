import { afterEach, describe, expect, it, vi } from "vitest";

const getNPCsMock = vi.fn();
const getCharactersMock = vi.fn();
const modifyCharacterMock = vi.fn();
const updateNPCMemoryMock = vi.fn();
const recordEventMock = vi.fn();

vi.mock("./services/characters", () => ({
  getCharacters: (...args: unknown[]) => getCharactersMock(...args),
  modifyCharacter: (...args: unknown[]) => modifyCharacterMock(...args),
}));

vi.mock("./npcs", () => ({
  getNPCs: (...args: unknown[]) => getNPCsMock(...args),
  updateNPCMemory: (...args: unknown[]) => updateNPCMemoryMock(...args),
}));

vi.mock("./services/chronicle", () => ({
  recordEvent: (...args: unknown[]) => recordEventMock(...args),
}));

import { runDirector } from "./services/director";

describe("director service", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("records fallback when no NPC action can run", async () => {
    getNPCsMock.mockResolvedValue([]);
    getCharactersMock.mockResolvedValue([]);

    const result = await runDirector();

    expect(result).toContain("No NPC action occurred");
    expect(recordEventMock).toHaveBeenCalledOnce();
    expect(modifyCharacterMock).not.toHaveBeenCalled();
  });

  it("applies selected action and records chronicle", async () => {
    getNPCsMock.mockResolvedValue([
      { id: "npc-1", name: "Lady Beatrice" },
    ]);
    getCharactersMock.mockResolvedValue([
      { id: "char-1", name: "Ari" },
    ]);
    modifyCharacterMock.mockResolvedValue(undefined);
    updateNPCMemoryMock.mockResolvedValue(undefined);
    recordEventMock.mockResolvedValue(undefined);

    const randomSpy = vi.spyOn(Math, "random");
    randomSpy.mockReturnValueOnce(0);
    randomSpy.mockReturnValueOnce(0);
    randomSpy.mockReturnValueOnce(0);

    const result = await runDirector();

    expect(modifyCharacterMock).toHaveBeenCalledWith(
      "char-1",
      "influence",
      1
    );
    expect(updateNPCMemoryMock).toHaveBeenCalledWith("npc-1", "Ari", 1);
    expect(result).toContain("supported");
    expect(recordEventMock).toHaveBeenCalledWith(
      "NPC",
      expect.stringContaining("supported")
    );
  });
});
