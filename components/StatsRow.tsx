import Tooltip from './Tooltip'
import InfoIcon from './InfoIcon'

export default function StatsRow({ wpm, rawWpm, acc, char, consistency }:
  { wpm:number; rawWpm:number; acc:number; char:{correct:number; incorrect:number}; consistency:number }){
  
  const explanations = {
    wpm: "Palabras por minuto (WPM): Mide la velocidad de escritura considerando solo las palabras escritas correctamente. Se calcula dividiendo los caracteres correctos entre 5 (promedio de caracteres por palabra) y luego entre los minutos transcurridos.",
    rawWpm: "WPM Bruto: Velocidad total de escritura incluyendo errores. Se calcula con todos los caracteres escritos (correctos e incorrectos) divididos entre 5 y luego entre los minutos transcurridos.",
    acc: "Precisión (Accuracy): Porcentaje de caracteres escritos correctamente. Se calcula como: (caracteres correctos / caracteres totales) × 100. Una mayor precisión indica menos errores de escritura.",
    char: "Caracteres: Muestra el conteo de caracteres correctos vs incorrectos. El formato es 'correctos/incorrectos'. Los espacios no se cuentan en esta métrica.",
    consistency: "Consistencia: Mide qué tan estable es tu velocidad de escritura a lo largo del tiempo. 100 significa velocidad perfectamente constante, mientras que valores más bajos indican mayor variación en la velocidad."
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
      <div className="badge flex items-center gap-1 w-full min-w-0">
        <Tooltip content={explanations.wpm} position="top">
          <InfoIcon className="w-3 h-3 opacity-70 hover:opacity-100 cursor-help transition-opacity flex-shrink-0" />
        </Tooltip>
        <div className="min-w-0 flex-1">
          <div className="text-xs opacity-80">wpm</div>
          <div className="font-bold text-sm">{wpm}</div>
        </div>
      </div>
      
      <div className="badge flex items-center gap-1 w-full min-w-0">
        <Tooltip content={explanations.rawWpm} position="top">
          <InfoIcon className="w-3 h-3 opacity-70 hover:opacity-100 cursor-help transition-opacity flex-shrink-0" />
        </Tooltip>
        <div className="min-w-0 flex-1">
          <div className="text-xs opacity-80">raw wpm</div>
          <div className="font-bold text-sm">{rawWpm}</div>
        </div>
      </div>
      
      <div className="badge flex items-center gap-1 w-full min-w-0">
        <Tooltip content={explanations.acc} position="top">
          <InfoIcon className="w-3 h-3 opacity-70 hover:opacity-100 cursor-help transition-opacity flex-shrink-0" />
        </Tooltip>
        <div className="min-w-0 flex-1">
          <div className="text-xs opacity-80">acc</div>
          <div className="font-bold text-sm">{acc}%</div>
        </div>
      </div>
      
      <div className="badge flex items-center gap-1 w-full min-w-0">
        <Tooltip content={explanations.char} position="top">
          <InfoIcon className="w-3 h-3 opacity-70 hover:opacity-100 cursor-help transition-opacity flex-shrink-0" />
        </Tooltip>
        <div className="min-w-0 flex-1">
          <div className="text-xs opacity-80">char</div>
          <div className="font-bold text-sm">{char.correct}/{char.incorrect}</div>
        </div>
      </div>
      
      <div className="badge flex items-center gap-1 w-full min-w-0">
        <Tooltip content={explanations.consistency} position="top">
          <InfoIcon className="w-3 h-3 opacity-70 hover:opacity-100 cursor-help transition-opacity flex-shrink-0" />
        </Tooltip>
        <div className="min-w-0 flex-1">
          <div className="text-xs opacity-80">const</div>
          <div className="font-bold text-sm">{consistency}</div>
        </div>
      </div>
    </div>
  )
}