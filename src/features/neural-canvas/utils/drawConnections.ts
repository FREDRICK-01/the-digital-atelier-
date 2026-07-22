import type { Node } from "../types/Node";
import { canvasConfig } from "../config/canvasConfig";
import { calculateDistance } from "./calculateDistance";


export function drawConnections(
  context: CanvasRenderingContext2D,
  nodes: Node[]
) {


  for (
    let i = 0;
    i < nodes.length;
    i++
  ) {


    for (
      let j = i + 1;
      j < nodes.length;
      j++
    ) {


      const distance =
        calculateDistance(
          nodes[i].x,
          nodes[i].y,
          nodes[j].x,
          nodes[j].y
        );



      if (
        distance <
        canvasConfig.maxDistance
      ) {


        const opacity =
          1 -
          distance /
          canvasConfig.maxDistance;



        context.beginPath();



        context.moveTo(
          nodes[i].x,
          nodes[i].y
        );


        context.lineTo(
          nodes[j].x,
          nodes[j].y
        );



        context.strokeStyle =
          `rgba(96,165,250,${opacity * 0.25})`;



        context.lineWidth = 1;



        context.stroke();


      }

    }

  }


}