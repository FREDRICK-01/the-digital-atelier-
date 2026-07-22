import type { Node } from "../types/Node";


export function animateNodes(
  nodes: Node[],
  width: number,
  height: number
) {


  nodes.forEach((node) => {


    node.x += node.vx;

    node.y += node.vy;



    if (
      node.x <= 0 ||
      node.x >= width
    ) {

      node.vx *= -1;

    }



    if (
      node.y <= 0 ||
      node.y >= height
    ) {

      node.vy *= -1;

    }


    node.pulse += 0.03;


  });


}