import { describe, expect, it } from "vitest";
import {
  createSceneState,
  endDrag,
  interrupt,
  moveDivider,
  setLocale,
  startDrag,
  tick,
  watchAgents,
} from "@/experience/machine";

describe("renovation scene state machine", () => {
  it("keeps divider as the single transformation source", () => {
    let state = createSceneState("en", false);
    state = startDrag(state);
    state = moveDivider(state, 0.42);
    expect(state.divider).toBe(0.42);
    expect(state.phase).toBe("dragging");
  });

  it("snaps toward 0, 50 and 100 percent", () => {
    let state = createSceneState("en", false);
    state = moveDivider(startDrag(state), 0.96);
    state = endDrag(state);
    expect(state.dividerTarget).toBe(1);
  });

  it("pauses Act 2 when the divider is grabbed", () => {
    let state = watchAgents(createSceneState("en", false));
    expect(state.phase).toBe("act2");
    state = interrupt(state);
    expect(state.phase).toBe("act2-paused");
    state = startDrag(state);
    expect(state.phase).toBe("dragging");
  });

  it("does not reset divider or act during a language switch", () => {
    let state = watchAgents(createSceneState("en", false));
    state = moveDivider(state, 0.9);
    state = setLocale(state, "ar");
    expect(state.divider).toBe(0.9);
    expect(state.act2Beat).toBe(1);
    expect(state.locale).toBe("ar");
    expect(state.phase).toBe("language-switch");
    state = tick(state, 1000);
    expect(state.divider).toBe(0.9);
    expect(state.act2Beat).toBe(1);
    expect(state.phase).toBe("act2");
  });

  it("skips automatic Act 2 when reduced motion is on", () => {
    let state = createSceneState("ar", true);
    state = tick(state, 4000);
    expect(state.phase).toBe("reduced");
    expect(state.act2Beat).toBe(0);
  });

  it("steps the narrative when reduced motion is on", () => {
    let state = createSceneState("en", true);
    state = watchAgents(state);
    expect(state.act2Beat).toBe(1);
    state = watchAgents(state);
    expect(state.act2Beat).toBe(2);
  });
});
