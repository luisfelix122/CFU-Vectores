
import React, { useState, useMemo } from 'react';
import Navegacion from './components/layout/Navegacion';
import LienzoVectores from './components/vector/LienzoVectores';
import FormularioVector from './components/vector/FormularioVector';
import ListaVectores from './components/vector/ListaVectores';
import Solucionador from './components/vector/Solucionador';
import PistasVectores from './components/vector/PistasVectores';
import { sumarVectores, detectarTipo } from './utils/matematicas';
import { Info, RotateCcw, Crosshair, HelpCircle } from 'lucide-react';
import ModalAyuda from './components/ui/ModalAyuda';

function App() {
  const [activeTab, setActiveTab] = useState('calculadora');
  const [verComponentes, setVerComponentes] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [vectores, setVectores] = useState([]);
  const [vectorEnEdicion, setVectorEnEdicion] = useState(null);

  const resultante = useMemo(() => sumarVectores(vectores), [vectores]);

  const agregarVector = (nuevo) => {
    if (vectorEnEdicion) {
      setVectores(vectores.map(v => v.id === vectorEnEdicion.id ? { ...nuevo, id: v.id } : v));
      setVectorEnEdicion(null);
    } else {
      setVectores([...vectores, nuevo]);
    }
  };

  const seleccionarParaEdicion = (id) => {
    const vector = vectores.find(v => v.id === id);
    if (vector) {
      setVectorEnEdicion(vector);
      setActiveTab('calculadora'); // Asegurarse de estar en la pestaña del formulario
    }
  };

  const eliminarVector = (id) => {
    setVectores(vectores.filter(v => v.id !== id));
  };

  const limpiarTodo = () => {
    setVectores([]);
  };

  // Detección de tipos para el laboratorio
  const detecciones = useMemo(() => {
    if (vectores.length < 2) return [];
    const res = [];
    for (let i = 0; i < vectores.length; i++) {
      for (let j = i + 1; j < vectores.length; j++) {
        const tipo = detectarTipo(vectores[i], vectores[j]);
        if (tipo) res.push({ tipo, v1: vectores[i].nombre, v2: vectores[j].nombre });
      }
    }
    return res;
  }, [vectores]);

  // Estado para retos
  const [retoActual, setRetoActual] = useState(null);
  const [mensajeReto, setMensajeReto] = useState("");
  const [mostrarAyudaReto, setMostrarAyudaReto] = useState(false);

  const retos = [
    {
      id: 1,
      texto: "Dibuja dos vectores ortogonales (90°)",
      ayuda: "Para lograrlo, dibuja un vector a 0° y otro a 90°. O uno a 45° y otro a 135°. La diferencia entre sus ángulos debe ser exactamente de 90°.",
      validar: () => detecciones.some(d => d.tipo === 'Vectores Ortogonales')
    },
    {
      id: 2,
      texto: "Dibuja dos vectores opuestos (180°)",
      ayuda: "Dibuja un vector en cualquier dirección y otro en la dirección contraria (+180°). Por ejemplo: 0° y 180°, o 90° y 270°.",
      validar: () => detecciones.some(d => d.tipo === 'Vectores Opuestos')
    },
    {
      id: 3,
      texto: "Dibuja un sistema con resultante > 100u",
      ayuda: "Dibuja varios vectores que apunten hacia el mismo cuadrante (ej: todos hacia el Noreste) para que sus magnitudes se sumen y superen las 100 unidades.",
      validar: () => resultante.magnitud > 100
    },
  ];

  const iniciarReto = () => {
    const random = retos[Math.floor(Math.random() * retos.length)];
    setRetoActual(random);
    setMensajeReto("");
    setMostrarAyudaReto(false);
  };

  const comprobarReto = () => {
    if (retoActual && retoActual.validar()) {
      setMensajeReto("✅ ¡Excelente! Reto superado.");
    } else {
      setMensajeReto("❌ Aún no... sigue intentando.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-200 selection:bg-primary/30 font-sans">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.06),transparent_50%)] pointer-events-none" />

      <Navegacion activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 p-10 md:p-14 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Panel Lateral Izquierdo - Persistente para Calculadora y Laboratorio */}
          {(activeTab === 'calculadora' || activeTab === 'laboratorio') && (
            <div className="lg:col-span-4 flex flex-col gap-8 animate-in fade-in slide-in-from-left duration-700">

              {activeTab === 'calculadora' ? (
                <FormularioVector
                  vectores={vectores}
                  onAgregar={agregarVector}
                  vectorEnEdicion={vectorEnEdicion}
                  onCancelarEdicion={() => setVectorEnEdicion(null)}
                />
              ) : (
                <div className="glass-panel p-8 border-accent/20 bg-slate-900/40 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-8 bg-accent rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                    <h3 className="text-2xl font-black text-white tracking-tight">Modo Laboratorio</h3>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Detecciones</h4>
                      {detecciones.length === 0 ? (
                        <div className="bg-black/30 p-5 rounded-2xl text-center text-slate-500 italic text-xs border border-white/5 shadow-inner">
                          Dibuja vectores para detectar relaciones.
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {detecciones.map((d, i) => (
                            <div key={i} className="bg-accent/10 border border-accent/30 p-4 rounded-2xl animate-in zoom-in duration-300">
                              <div className="flex items-center gap-2 text-accent font-black text-xs uppercase tracking-wider mb-1">
                                <Crosshair size={14} />
                                {d.tipo}
                              </div>
                              <p className="text-slate-400 text-[10px] font-bold">Entre {d.v1} y {d.v2}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Retos de Física</h4>
                      {!retoActual ? (
                        <button
                          onClick={iniciarReto}
                          className="w-full py-4 bg-accent/20 hover:bg-accent text-accent hover:text-white font-black rounded-xl transition-all border border-accent/30 text-xs uppercase tracking-widest"
                        >
                          Dame un Reto
                        </button>
                      ) : (
                        <div className="space-y-4">
                          <div className="bg-black/40 p-5 rounded-2xl border border-white/10 shadow-inner relative group">
                            <p className="text-white text-xs font-bold leading-relaxed pr-8">{retoActual.texto}</p>
                            <button
                              onClick={() => setMostrarAyudaReto(!mostrarAyudaReto)}
                              className={`absolute top-4 right-4 p-1 rounded-full transition-all ${mostrarAyudaReto ? 'bg-accent text-white' : 'text-slate-600 hover:text-accent hover:bg-accent/10'}`}
                              title="Ver cómo hacerlo"
                            >
                              <Info size={14} />
                            </button>

                            {mostrarAyudaReto && (
                              <div className="mt-4 pt-4 border-t border-white/5 animate-in slide-in-from-top-2 duration-300">
                                <p className="text-[10px] text-accent font-medium leading-relaxed italic">
                                  💡 {retoActual.ayuda}
                                </p>
                              </div>
                            )}
                          </div>
                          {mensajeReto && (
                            <div className={`p-3 rounded-xl text-[10px] font-black text-center uppercase tracking-widest ${mensajeReto.includes('✅') ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                              {mensajeReto}
                            </div>
                          )}
                          <div className="flex gap-3">
                            <button
                              onClick={comprobarReto}
                              className="flex-1 py-3 bg-accent text-white font-black rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-accent/20 transition-transform active:scale-95"
                            >
                              Validar
                            </button>
                            <button
                              onClick={iniciarReto}
                              className="px-5 py-3 bg-slate-800 text-slate-400 font-bold rounded-xl text-[10px] uppercase tracking-widest hover:text-white transition-colors"
                            >
                              Saltar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Lista de Vectores - Visible en ambos modos */}
              <div className="flex-1">
                <ListaVectores
                  vectores={vectores}
                  onEliminar={eliminarVector}
                  onEditar={seleccionarParaEdicion}
                />

                {vectores.length > 0 && (
                  <button
                    onClick={limpiarTodo}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-red-500/5 hover:bg-red-500/10 text-red-400/60 hover:text-red-400 rounded-xl transition-all border border-red-500/10 font-black text-[10px] uppercase tracking-[0.2em]"
                  >
                    <RotateCcw size={14} /> Formatear Escena
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Área Central (Canvas / Solver) */}
          <div className={`${activeTab === 'solucionador' ? 'lg:col-span-12' : 'lg:col-span-8'} space-y-6 animate-in fade-in duration-1000`}>
            {activeTab !== 'solucionador' ? (
              <div className="h-full flex flex-col gap-6">
                <div className="flex-1 glass-panel p-2 min-h-[500px]">
                  <LienzoVectores
                    vectores={vectores}
                    resultante={resultante}
                    modo={activeTab}
                    verComponentes={verComponentes}
                    onVectorUpdate={agregarVector}
                  />
                </div>

                {resultante.magnitud > 0 && (
                  <div className="glass-panel p-6 flex flex-wrap items-center justify-between gap-6 border-secondary/20 bg-secondary/5">
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mb-1">Vector Resultante (R)</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-white">{resultante.magnitud.toFixed(2)}</span>
                          <span className="text-slate-400 font-medium">unidades</span>
                        </div>
                      </div>
                      <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                      <div>
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mb-1">Dirección</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-white">{resultante.angulo.toFixed(2)}°</span>
                          <span className="text-slate-400 font-medium">grados</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-white/5">
                        <span className="text-xs font-bold text-slate-400 uppercase">Ver Componentes</span>
                        <button
                          onClick={() => setVerComponentes(!verComponentes)}
                          className={`w-10 h-5 rounded-full transition-colors relative ${verComponentes ? 'bg-primary' : 'bg-slate-700'}`}
                        >
                          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${verComponentes ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 rounded-full text-secondary font-bold text-sm result-glow">
                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                        Cálculo Preciso
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Solucionador vectores={vectores} resultante={resultante} />
            )}
          </div>
        </div>
      </main>

      <footer className="py-6 px-8 border-t border-white/5 text-center text-slate-600 text-sm">
        <p>&copy; 2026 CFU - Herramienta Educativa de Vectores. Diseñado para aprender física.</p>
      </footer>

      {/* Botón Flotante de Ayuda */}
      <button
        onClick={() => setIsHelpOpen(true)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-primary hover:bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all z-40"
        title="¿Necesitas ayuda?"
      >
        <HelpCircle size={24} />
      </button>

      <ModalAyuda
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        activeTab={activeTab}
      />
    </div>
  );
}

export default App;
