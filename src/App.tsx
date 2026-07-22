import NeuralCanvas from "./features/neural-canvas/components/NeuralCanvas";


function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">

      <NeuralCanvas />

      <main
        className="
          relative
          z-10
          flex
          min-h-screen
          items-center
          justify-center
        "
      >
        <h1
          className="
            text-6xl
            font-bold
            text-white
          "
        >
          The Digital Atelier 🌹
        </h1>
      </main>

    </div>
  );
}


export default App;