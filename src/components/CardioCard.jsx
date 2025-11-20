import { DrogasCardiovasculares } from "@utils/cardiovascular";

const CardioCard = () => {

    return (

<div class="max-w-6xl mx-auto p-6">
  <div class="text-center mb-8">
    <h1 class="text-3xl font-bold tex-blac mb-2">Drogas Cardiovasculares</h1>
    <p class="text-gray-800">Selecciona un medicamento para calcular la dosis</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {
        DrogasCardiovasculares.map((droga, index) => {
          return (
            <div key={index} class="bg-white backdrop-blur-md rounded-2xl p-6 border border-slate-900 hover:animate-slide-out-top hover:border-gray-400 transition-all duration-300 group cursor-pointer">
              <div class="flex items-center justify-between mb-4">
                
                  <h3 class="text-xl font-bold text-slate-800">{droga.nombre}</h3>
                  
                
                <div class="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span class="text-gray-700 font-bold">D</span>
                </div>
              </div>
              <button class="w-full bg-black/90 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl">
                Usar calculadora
              </button>
            </div>
          )
        })
      }
  </div>
</div>
    )
}

export default CardioCard;