import type { Mouse } from "../types/Mouse";


export function handleMouse(
  event: MouseEvent,
  mouse: Mouse
) {


  mouse.x =
    event.clientX;


  mouse.y =
    event.clientY;


}