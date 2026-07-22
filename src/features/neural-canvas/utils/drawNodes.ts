import type { Node } from "../types/Node";

import { canvasConfig } from "../config/canvasConfig";

import { pulseEffect } from "../effects/pulseEffect";

import { glowEffect } from "../effects/glowEffect";


export function drawNodes(
  context: CanvasRenderingContext2D,
  nodes: Node[]
) {


  nodes.forEach((node)=>{


    const radius =
      pulseEffect(
        node.baseRadius,
        node.pulse
      );


    context.beginPath();


    context.arc(
      node.x,
      node.y,
      radius,
      0,
      Math.PI * 2
    );


    glowEffect(context);


    context.fillStyle =
      canvasConfig.colors.nodes;


    context.fill();


  });


}