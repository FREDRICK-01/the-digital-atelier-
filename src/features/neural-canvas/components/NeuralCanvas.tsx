import { useEffect, useRef, useState } from "react";

import { createNodes } from "../utils/createNodes";
import { animateNodes } from "../utils/animateNodes";
import { drawNodes } from "../utils/drawNodes";
import { drawConnections } from "../utils/drawConnections";
import { handleMouse } from "../utils/handleMouse";

import type { Mouse } from "../types/Mouse";
import type { Node } from "../types/Node";

import { canvasConfig } from "../config/canvasConfig";
import { useCanvasResize } from "../hooks/useCanvasResize";


function NeuralCanvas() {

  const canvasRef =
    useRef<HTMLCanvasElement>(null);


  const nodesRef =
    useRef<Node[]>([]);


  const mouseRef =
    useRef<Mouse>({
      x:0,
      y:0,
      radius:
        canvasConfig.mouse.radius
    });



  const [canvas, setCanvas] =
    useState<HTMLCanvasElement | null>(null);



  useEffect(()=>{

    setCanvas(canvasRef.current);

  },[]);



  useCanvasResize(canvas);



  useEffect(()=>{


    const canvas =
      canvasRef.current;


    if(!canvas) return;



    const context =
      canvas.getContext("2d");


    if(!context) return;



    nodesRef.current =
      createNodes(
        canvas.width,
        canvas.height
      );



    const mouse =
      mouseRef.current;



    const mouseMove =
      (event:MouseEvent)=>{

        handleMouse(
          event,
          mouse
        );

      };



    window.addEventListener(
      "mousemove",
      mouseMove
    );



    let animationId:number;



    const render = ()=>{


      /*
        background
      */

      context.fillStyle =
        canvasConfig.background;


      context.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
      );



      const nodes =
        nodesRef.current;



      animateNodes(
        nodes,
        canvas.width,
        canvas.height
      );



      drawConnections(
        context,
        nodes
      );


      drawNodes(
        context,
        nodes
      );



      animationId =
        requestAnimationFrame(
          render
        );


    };



    render();



    return ()=>{


      cancelAnimationFrame(
        animationId
      );


      window.removeEventListener(
        "mousemove",
        mouseMove
      );


    };


  },[]);



  return (

    <canvas

      ref={canvasRef}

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