import {
  act,
  renderHook,
} from "@testing-library/react";

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { useDebounce } from "./useDebounce";

describe("useDebounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("updates only after the delay", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      {
        initialProps: {
          value: "phone",
        },
      },
    );

    expect(result.current).toBe("phone");

    rerender({
      value: "laptop",
    });

    expect(result.current).toBe("phone");

    act(() => {
      vi.advanceTimersByTime(499);
    });

    expect(result.current).toBe("phone");

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current).toBe("laptop");
  });

  it("cancels the previous timer", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      {
        initialProps: {
          value: "p",
        },
      },
    );

    rerender({
      value: "ph",
    });

    act(() => {
      vi.advanceTimersByTime(300);
    });

    rerender({
      value: "phone",
    });

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current).toBe("p");

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(result.current).toBe("phone");
  });
});