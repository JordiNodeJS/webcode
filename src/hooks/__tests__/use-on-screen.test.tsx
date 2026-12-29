import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import useOnScreen from "@/hooks/use-on-screen";

function Sonda() {
  const { ref, isIntersecting } = useOnScreen();
  return <div ref={ref}>{isIntersecting ? "visible" : "oculto"}</div>;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useOnScreen", () => {
  it("empieza oculto y pasa a visible cuando el observador lo detecta", () => {
    let callback: IntersectionObserverCallback = () => {};
    class ObservadorFalso {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    }
    vi.stubGlobal("IntersectionObserver", ObservadorFalso);

    render(<Sonda />);
    expect(screen.getByText("oculto")).toBeInTheDocument();

    act(() => {
      callback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
    expect(screen.getByText("visible")).toBeInTheDocument();
  });
});
