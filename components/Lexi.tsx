"use client";
import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import { Cat as Portrait } from "./Cat";

let webgl: boolean | undefined;
function canRender() {
  if (webgl !== undefined) return webgl;
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    webgl = !!context;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

const Renderer = dynamic<{ pet?: number; small?: boolean }>(
  async () => (canRender() ? (await import("./LexiModel")).default : Portrait),
  { ssr: false, loading: Portrait },
);
class Fallback extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Portrait /> : this.props.children;
  }
}
export function Lexi({ pet, small }: { pet?: number; small?: boolean }) {
  return (
    <Fallback>
      <Renderer pet={pet} small={small} />
    </Fallback>
  );
}
