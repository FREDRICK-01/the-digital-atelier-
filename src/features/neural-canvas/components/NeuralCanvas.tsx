import { useEffect, useRef } from "react";

import { createNodes } from "../utils/createNodes";
import { animateNodes } from "../utils/animateNodes";
import { canvasConfig } from "../config/canvasConfig";


function NeuralCanvas() {

  const canvasRef = useRef<HTMLCanvasElement>(null);


  useEffect(() => {

    const canvas = canvasRef.current;

    if (!canvas) return;


    const context = canvas.getContext("2d");

    if (!context) return;



    const resizeCanvas = () => {

      canvas.width = window.innerWidth;

      canvas.height = window.innerHeight;

    };


    resizeCanvas();



    let nodes = createNodes(
      canvas.width,
      canvas.height
    );



    let animationFrameId: number;



    const render = () => {


      /*
        Background
      */
      context.fillStyle = "#020617";

      context.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
      );



      /*
        Move nodes
      */
      animateNodes(
        nodes,
        canvas.width,
        canvas.height
      );



      /*
        Draw connections
      */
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


          const dx =
            nodes[i].x -
            nodes[j].x;


          const dy =
            nodes[i].y -
            nodes[j].y;



          const distance =
            Math.sqrt(
              dx * dx +
              dy * dy
            );



          if (
            distance <
            canvasConfig.maxDistance
          ) {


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
              canvasConfig.colors.lines;


            context.lineWidth = 1;


            context.stroke();

          }

        }

      }



      /*
        Draw nodes
      */
      nodes.forEach((node) => {


        context.beginPath();


        context.arc(
          node.x,
          node.y,
          node.radius,
          0,
          Math.PI * 2
        );



        context.fillStyle =
          canvasConfig.colors.nodes;



        context.shadowBlur = 20;


        context.shadowColor =
          canvasConfig.colors.glow;



        context.fill();



      });



      animationFrameId =
        requestAnimationFrame(render);


    };



    render();



    window.addEventListener(
      "resize",
      () => {

        resizeCanvas();


        nodes = createNodes(
          canvas.width,
          canvas.height
        );

      }
    );



    return () => {

      cancelAnimationFrame(
        animationFrameId
      );

    };


  }, []);



  return (

    <canvas

      ref={canvasRef}

      id="neural-canvas"

      className="
        fixed
        inset-0
        z-0
        h-full
        w-full
        pointer-events-none
      "

    />

  );

}


export default NeuralCanvas;