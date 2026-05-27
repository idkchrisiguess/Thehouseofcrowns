import { beforeEach, describe, expect, it, vi } from "vitest";

const docMock = vi.fn();
const setDocMock = vi.fn();
const getDocMock = vi.fn();
const onSnapshotMock = vi.fn();
const runTransactionMock = vi.fn();

vi.mock("firebase/firestore", () => ({
  doc: (...args: unknown[]) => docMock(...args),
  setDoc: (...args: unknown[]) => setDocMock(...args),
  getDoc: (...args: unknown[]) => getDocMock(...args),
  onSnapshot: (...args: unknown[]) => onSnapshotMock(...args),
  runTransaction: (...args: unknown[]) => runTransactionMock(...args),
}));

vi.mock("./firebase", () => ({
  db: { __brand: "db" },
}));

import { GAME_PHASE } from "@/src/lib/constants";
import { claimGM, initGame, nextRound, setPhase, subscribeGame } from "./game";

describe("game service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    docMock.mockReturnValue({ id: "game-ref" });
  });

  it("initializes the game document when missing", async () => {
    getDocMock.mockResolvedValue({ exists: () => false });

    await initGame();

    expect(setDocMock).toHaveBeenCalledOnce();
    expect(setDocMock).toHaveBeenCalledWith(
      { id: "game-ref" },
      expect.objectContaining({
        phase: GAME_PHASE.ARRIVAL,
        round: 1,
        votingOpen: false,
        houseActive: false,
        updatedBy: "",
      })
    );
  });

  it("claims GM when seat is empty", async () => {
    runTransactionMock.mockImplementation(async (_db, fn) =>
      fn({
        get: vi.fn().mockResolvedValue({
          exists: () => true,
          data: () => ({ gmPlayerName: null }),
        }),
        update: vi.fn(),
      })
    );

    const result = await claimGM("The Regent");

    expect(result).toBe(true);
  });

  it("rejects GM claim from another player", async () => {
    runTransactionMock.mockImplementation(async (_db, fn) =>
      fn({
        get: vi.fn().mockResolvedValue({
          exists: () => true,
          data: () => ({ gmPlayerName: "CurrentGM" }),
        }),
        update: vi.fn(),
      })
    );

    const result = await claimGM("NewGM");

    expect(result).toBe(false);
  });

  it("advances round and resets transient game flags", async () => {
    const tx = {
      get: vi.fn().mockResolvedValue({
        exists: () => true,
        data: () => ({ round: 3 }),
      }),
      update: vi.fn(),
    };
    runTransactionMock.mockImplementation(async (_db, fn) => fn(tx));

    await nextRound("GM");

    expect(tx.update).toHaveBeenCalledWith(
      { id: "game-ref" },
      expect.objectContaining({
        round: 4,
        phase: GAME_PHASE.ARRIVAL,
        votingOpen: false,
        houseActive: false,
        updatedBy: "GM",
      })
    );
  });

  it("toggles phase flags when phase changes", async () => {
    const tx = {
      get: vi.fn().mockResolvedValue({ exists: () => true }),
      update: vi.fn(),
    };
    runTransactionMock.mockImplementation(async (_db, fn) => fn(tx));

    await setPhase(GAME_PHASE.HOUSE_AWAKENS, "GM");

    expect(tx.update).toHaveBeenCalledWith(
      { id: "game-ref" },
      expect.objectContaining({
        phase: GAME_PHASE.HOUSE_AWAKENS,
        votingOpen: false,
        houseActive: true,
        updatedBy: "GM",
      })
    );
  });

  it("subscribes to game document snapshots", () => {
    const callback = vi.fn();
    const unsubscribe = vi.fn();
    onSnapshotMock.mockImplementation((_ref, handler) => {
      handler({ data: () => ({ round: 2 }) });
      return unsubscribe;
    });

    const result = subscribeGame(callback);

    expect(callback).toHaveBeenCalledWith(
      expect.objectContaining({
        round: 2,
        phase: GAME_PHASE.ARRIVAL,
        votingOpen: false,
        houseActive: false,
      })
    );
    expect(result).toBe(unsubscribe);
  });

  it("normalizes legacy phase values from saved game docs", () => {
    const callback = vi.fn();
    onSnapshotMock.mockImplementation((_ref, handler) => {
      handler({
        data: () => ({
          round: 2,
          phase: "REVEAL",
          votingOpen: false,
          houseActive: false,
        }),
      });
      return vi.fn();
    });

    subscribeGame(callback);

    expect(callback).toHaveBeenCalledWith(
      expect.objectContaining({
        phase: GAME_PHASE.BETRAYAL,
        votingOpen: false,
        houseActive: false,
      })
    );
  });
});
