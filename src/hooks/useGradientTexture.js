import { useMemo } from "react";
import * as THREE from "three";

export function useGradientTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);

    gradient.addColorStop(0, "#6e6e6eff");
    gradient.addColorStop(0.5, "#66572cff");
    gradient.addColorStop(1, "#6e6e6eff");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; // щоб не повторювався
    tex.minFilter = THREE.LinearFilter; // згладжування
    return tex;
  }, []);
}
