import { canvasConfig } from "../config/canvasConfig";


export function glowEffect(
  context: CanvasRenderingContext2D,
  active = false
) {

  context.shadowBlur = active
    ? 35
    : 20;


  context.shadowColor = active
    ? canvasConfig.colors.active
    : canvasConfig.colors.glow;

}