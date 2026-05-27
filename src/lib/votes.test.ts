import { beforeEach, describe, expect, it, vi } from "vitest";

const collectionMock = vi.fn();
const docMock = vi.fn();
const getDocsMock = vi.fn();
const onSnapshotMock = vi.fn();
const runTransactionMock = vi.fn();
const writeBatchMock = vi.fn();
const serverTimestampMock = vi.fn();

vi.mock("firebase/firestore", () => ({
  collection: (...args: unknown[]) => collectionMock(...args),
  doc: (...args: unknown[]) => docMock(...args),
  getDocs: (...args: unknown[]) => getDocsMock(...args),
  onSnapshot: (...args: unknown[]) => onSnapshotMock(...args),
  runTransaction: (...args: unknown[]) => runTransactionMock(...args),
  writeBatch: (...args: unknown[]) => writeBatchMock(...args),
  serverTimestamp: () => serverTimestampMock(),
}));

vi.mock("./firebase", () => ({
  db: { __brand: "db" },
}));

import { castVote, revealVotes, subscribeVotes } from "./votes";

describe("votes service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    serverTimestampMock.mockReturnValue("ts");
    collectionMock.mockImplementation((_db, name: string) => ({ name }));
    docMock.mockImplementation((collectionRef) => ({
      id: `doc-${collectionRef.name}`,
      collectionName: collectionRef.name,
    }));
  });

  it("casts vote and records chronicle entry in one batch", async () => {
    const batch = {
      set: vi.fn(),
      commit: vi.fn().mockResolvedValue(undefined),
    };
    writeBatchMock.mockReturnValue(batch);

    await castVote("Ari", "Mako", "gm");

    expect(batch.set).toHaveBeenCalledTimes(2);
    expect(batch.commit).toHaveBeenCalledOnce();
  });

  it("reveals only unrevealed votes", async () => {
    const refs = [{ id: "a" }, { id: "b" }];
    getDocsMock.mockResolvedValue({
      empty: false,
      docs: refs.map((ref) => ({ ref })),
    });

    const tx = {
      get: vi
        .fn()
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ revealed: false }),
        })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ revealed: true }),
        }),
      update: vi.fn(),
    };
    runTransactionMock.mockImplementation(async (_db, fn) => fn(tx));

    await revealVotes("gm");

    expect(tx.update).toHaveBeenCalledTimes(1);
    expect(tx.update).toHaveBeenCalledWith(
      refs[0],
      expect.objectContaining({ revealed: true, updatedBy: "gm" })
    );
  });

  it("maps vote snapshots into typed vote objects", () => {
    const callback = vi.fn();
    const unsubscribe = vi.fn();

    onSnapshotMock.mockImplementation((_ref, handler) => {
      handler({
        docs: [
          {
            id: "vote-1",
            data: () => ({ voter: "Ari", target: "Mako", revealed: false }),
          },
        ],
      });
      return unsubscribe;
    });

    const result = subscribeVotes(callback);

    expect(callback).toHaveBeenCalledWith([
      { id: "vote-1", voter: "Ari", target: "Mako", revealed: false },
    ]);
    expect(result).toBe(unsubscribe);
  });
});
