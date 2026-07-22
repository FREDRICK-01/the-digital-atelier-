import type { Node } from "../types/Node";
import { canvasConfig } from "../config/canvasConfig";


export function createNodes(
  width: number,
  height: number
): Node[] {

  return Array.from(
    {
      length: canvasConfig.nodeCount,
    },
    () => ({

      x: Math.random() * width,

      y: Math.random() * height,


      vx:
        (Math.random() - 0.5) *
        canvasConfig.speed,


      vy:
        (Math.random() - 0.5) *
        canvasConfig.speed,


      radius:
        canvasConfig.nodeRadius,

    })
  );

}