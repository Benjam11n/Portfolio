import { act, renderHook } from "@testing-library/react";

import { useShouldReduceMotion } from "./use-should-reduce-motion";

describe(useShouldReduceMotion, () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each([
    { hardwareConcurrency: 4 },
    { deviceMemory: 4 },
    { connection: { saveData: true } },
  ])("reduces motion for %o", (signals) => {
    vi.stubGlobal("navigator", signals);
    const { result } = renderHook(() => useShouldReduceMotion());
    expect(result.current).toBeTruthy();
  });

  it("responds to motion preference changes and cleans up", () => {
    vi.stubGlobal("navigator", { deviceMemory: 8, hardwareConcurrency: 8 });
    const media = Object.assign(new EventTarget(), { matches: false });
    const add = vi.spyOn(media, "addEventListener");
    const remove = vi.spyOn(media, "removeEventListener");
    vi.spyOn(window, "matchMedia").mockReturnValue(media as MediaQueryList);
    const { result, unmount } = renderHook(() => useShouldReduceMotion());
    const second = renderHook(() => useShouldReduceMotion());
    expect(add).toHaveBeenCalledTimes(1);
    expect(result.current).toBeFalsy();
    act(() => {
      media.matches = true;
      media.dispatchEvent(new Event("change"));
    });
    expect(result.current).toBeTruthy();
    expect(second.result.current).toBeTruthy();
    second.unmount();
    expect(remove).not.toHaveBeenCalled();
    unmount();
    expect(remove).toHaveBeenCalledWith("change", expect.any(Function));
  });
});
