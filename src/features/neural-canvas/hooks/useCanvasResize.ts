import { useEffect } from "react";


export function useCanvasResize(
  canvas: HTMLCanvasElement | null
) {


  useEffect(()=>{


    if(!canvas) return;



    const resize = ()=>{

      canvas.width =
        window.innerWidth;


      canvas.height =
        window.innerHeight;

    };


    resize();


    window.addEventListener(
      "resize",
      resize
    );


    return ()=>{

      window.removeEventListener(
        "resize",
        resize
      );

    };


  },[canvas]);


}