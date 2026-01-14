
import React, { useState, useEffect } from 'react';
import 'katex/dist/katex.min.css';
import { BlockMath } from 'react-katex';
import { ChevronLeft, ChevronRight, CheckCircle2, Play, ArrowRight } from 'lucide-react';

const Solucionador = ({ vectores, resultante }) => {
    const [pasoActual, setPasoActual] = useState(0); // 0 es el estado "Empecemos"
    const [subPaso, setSubPaso] = useState(0);

    // Reiniciar subpaso cuando cambia el paso principal
    useEffect(() => {
        setSubPaso(0);
    }, [pasoActual]);

    if (vectores.length === 0) {
        return (
            <div className="glass-panel p-16 text-center animate-in zoom-in duration-500">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">🧮</span>
                </div>
                <p className="text-xl font-bold text-white mb-2">Sin datos para procesar</p>
                <p className="text-slate-500">Agrega vectores en la calculadora para ver la resolución matemática aquí.</p>
            </div>
        );
    }

    // Definición de pasos granulares
    const renderPaso = () => {
        switch (pasoActual) {
            case 0: // Pantalla de Inicio
                return (
                    <div className="flex flex-col items-center justify-center text-center py-20 animate-in fade-in zoom-in duration-700">
                        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 border border-primary/20 shadow-2xl shadow-primary/10">
                            <Play className="text-primary fill-primary" size={40} />
                        </div>
                        <h2 className="text-5xl font-black text-white tracking-tighter mb-4">¡Empecemos!</h2>
                        <p className="text-slate-400 max-w-md mx-auto leading-relaxed mb-10">
                            Vamos a resolver este sistema de {vectores.length} vectores paso a paso usando el método analítico de descomposición rectangular.
                        </p>
                        <button
                            onClick={() => setPasoActual(1)}
                            className="bg-primary hover:bg-blue-600 text-white font-black px-10 py-4 rounded-2xl flex items-center gap-3 transition-all hover:scale-105 shadow-xl shadow-primary/20"
                        >
                            Iniciar Resolución <ArrowRight size={20} />
                        </button>
                    </div>
                );

            case 1: // Descomposición
                return (
                    <div className="space-y-10">
                        <div className="space-y-2">
                            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Fase 01</h4>
                            <h3 className="text-3xl font-black text-white tracking-tight">Descomposición Rectangular</h3>
                        </div>

                        <div className="space-y-6">
                            {/* Subpaso 1: Teoría */}
                            <div className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 animate-in slide-in-from-bottom-4 duration-500">
                                <p className="text-slate-300 text-sm leading-relaxed">
                                    Proyectamos cada vector en los ejes coordenados. La componente horizontal usa <span className="text-primary font-bold">Coseno</span> y la vertical usa <span className="text-accent font-bold">Seno</span>.
                                </p>
                            </div>

                            {/* Subpaso 2+: Fórmulas por Vector */}
                            <div className="grid grid-cols-1 gap-4 overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5">
                                            <th className="py-4 px-4">Vector</th>
                                            <th className="py-4 px-4">Planteamiento (X)</th>
                                            <th className="py-4 px-4">Planteamiento (Y)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {vectores.map((v, idx) => (
                                            <tr key={v.id} className={`transition-all duration-700 ${subPaso > idx ? 'opacity-100' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                                                <td className="py-6 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-2 h-6 rounded-full" style={{ backgroundColor: v.color }} />
                                                        <span className="font-bold text-white">{v.nombre}</span>
                                                    </div>
                                                </td>
                                                <td className="py-6 px-4">
                                                    <div className="space-y-2">
                                                        {subPaso > idx + 0.1 && <div className="text-[10px] font-mono text-slate-500 italic block">Vx = V \cdot \cos(\theta)</div>}
                                                        {subPaso > idx + 0.3 && <div className="text-[11px] font-mono text-primary font-bold">{v.magnitud} \cdot \cos({v.angulo}°)</div>}
                                                        {subPaso > idx + 0.6 && <div className="text-xl font-black text-white">{(v.magnitud * Math.cos(v.angulo * Math.PI / 180)).toFixed(2)}u</div>}
                                                    </div>
                                                </td>
                                                <td className="py-6 px-4">
                                                    <div className="space-y-2">
                                                        {subPaso > idx + 0.1 && <div className="text-[10px] font-mono text-slate-500 italic block">Vy = V \cdot \sin(\theta)</div>}
                                                        {subPaso > idx + 0.3 && <div className="text-[11px] font-mono text-accent font-bold">{v.magnitud} \cdot \sin({v.angulo}°)</div>}
                                                        {subPaso > idx + 0.6 && <div className="text-xl font-black text-white">{(v.magnitud * Math.sin(v.angulo * Math.PI / 180)).toFixed(2)}u</div>}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Botón para avanzar subpaso */}
                        {subPaso <= vectores.length ? (
                            <div className="flex justify-center pt-8 border-t border-white/5">
                                <button
                                    onClick={() => setSubPaso(prev => prev + 1)}
                                    className="bg-white/5 hover:bg-white/10 text-white font-black px-8 py-3 rounded-xl flex items-center gap-2 border border-white/10 transition-all"
                                >
                                    Revelar análisis de {vectores[subPaso] ? vectores[subPaso].nombre : 'siguiente'} <ChevronRight size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex justify-center pt-8 border-t border-white/5">
                                <button
                                    onClick={() => setPasoActual(2)}
                                    className="bg-primary text-white font-black px-8 py-4 rounded-2xl flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                                >
                                    Siguiente Fase: Sumatoria <ChevronRight size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                );

            case 2: // Sumatoria
                return (
                    <div className="space-y-12 animate-in slide-in-from-right duration-500">
                        <div className="space-y-2">
                            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Fase 02</h4>
                            <h3 className="text-3xl font-black text-white tracking-tight">Sumatoria de Componentes</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Eje X */}
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Eje Horizontal (X)</h4>
                                    {subPaso > 0 && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-black">Sumando...</span>}
                                </div>
                                <div className="bg-black/40 border border-white/5 p-8 rounded-3xl min-h-[300px] flex flex-col justify-center">
                                    {subPaso > 0 && (
                                        <div className="space-y-8 animate-in zoom-in duration-500">
                                            <div className="font-mono text-center opacity-60">
                                                <BlockMath math="\sum R_x = V_{1x} + V_{2x} + \dots" />
                                            </div>
                                            {subPaso > 1 && (
                                                <div className="font-mono text-center animate-in slide-in-from-bottom-2 duration-500">
                                                    <BlockMath math={`\\sum R_x = ${vectores.map(v => (v.magnitud * Math.cos(v.angulo * Math.PI / 180)).toFixed(2)).join(' + ')}`} />
                                                </div>
                                            )}
                                            {subPaso > 2 && (
                                                <div className="pt-8 border-t border-white/10 animate-in zoom-in duration-700">
                                                    <p className="text-[10px] font-black text-slate-500 text-center uppercase mb-2">Total en X</p>
                                                    <h5 className="text-4xl font-black text-white text-center tracking-tighter">{resultante.x.toFixed(2)}u</h5>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Eje Y */}
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-[10px] font-black text-accent uppercase tracking-widest">Eje Vertical (Y)</h4>
                                    {subPaso > 0 && <span className="text-[10px] bg-accent/10 text-accent px-2 py-0.5 rounded-full font-black">Sumando...</span>}
                                </div>
                                <div className="bg-black/40 border border-white/5 p-8 rounded-3xl min-h-[300px] flex flex-col justify-center">
                                    {subPaso > 3 && (
                                        <div className="space-y-8 animate-in zoom-in duration-500">
                                            <div className="font-mono text-center opacity-60">
                                                <BlockMath math="\sum R_y = V_{1y} + V_{2y} + \dots" />
                                            </div>
                                            {subPaso > 4 && (
                                                <div className="font-mono text-center animate-in slide-in-from-bottom-2 duration-500">
                                                    <BlockMath math={`\\sum R_y = ${vectores.map(v => (v.magnitud * Math.sin(v.angulo * Math.PI / 180)).toFixed(2)).join(' + ')}`} />
                                                </div>
                                            )}
                                            {subPaso > 5 && (
                                                <div className="pt-8 border-t border-white/10 animate-in zoom-in duration-700">
                                                    <p className="text-[10px] font-black text-slate-500 text-center uppercase mb-2">Total en Y</p>
                                                    <h5 className="text-4xl font-black text-white text-center tracking-tighter">{resultante.y.toFixed(2)}u</h5>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center pt-8">
                            {subPaso <= 5 ? (
                                <button
                                    onClick={() => setSubPaso(prev => prev + 1)}
                                    className="bg-white/5 hover:bg-white/10 text-white font-black px-8 py-3 rounded-xl border border-white/10 transition-all"
                                >
                                    Ver siguiente suma <ChevronRight size={16} />
                                </button>
                            ) : (
                                <button
                                    onClick={() => setPasoActual(3)}
                                    className="bg-primary text-white font-black px-8 py-4 rounded-2xl flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                                >
                                    Fase Final: Módulo y Ángulo <ChevronRight size={20} />
                                </button>
                            )}
                        </div>
                    </div>
                );

            case 3: // Resultado Final
                return (
                    <div className="space-y-12 animate-in slide-in-from-right duration-500">
                        <div className="space-y-2">
                            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Fase 03</h4>
                            <h3 className="text-3xl font-black text-white tracking-tight">Magnitud y Dirección Final</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Pitágoras */}
                            <div className="space-y-6">
                                {subPaso > 0 && (
                                    <div className="space-y-6 animate-in zoom-in">
                                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cálculo del Módulo</h4>
                                        <div className="bg-black/50 p-8 rounded-3xl border border-white/5 text-center space-y-4">
                                            <BlockMath math="R = \sqrt{R_x^2 + R_y^2}" />
                                            {subPaso > 1 && <BlockMath math={`R = \\sqrt{(${resultante.x.toFixed(2)})^2 + (${resultante.y.toFixed(2)})^2}`} />}
                                            {subPaso > 2 && <div className="text-3xl font-black text-white pt-4 border-t border-white/5">{resultante.magnitud.toFixed(2)} u</div>}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Arcotangente */}
                            <div className="space-y-6">
                                {subPaso > 3 && (
                                    <div className="space-y-6 animate-in zoom-in">
                                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cálculo de la Dirección</h4>
                                        <div className="bg-black/50 p-8 rounded-3xl border border-white/5 text-center space-y-4">
                                            <BlockMath math="\theta = \arctan\left(\frac{R_y}{R_x}\right)" />
                                            {subPaso > 4 && <BlockMath math={`\\theta = \\arctan\\left(\\frac{${resultante.y.toFixed(2)}}{${resultante.x.toFixed(2)}}\\right)`} />}
                                            {subPaso > 5 && <div className="text-3xl font-black text-white pt-4 border-t border-white/5">{resultante.angulo.toFixed(2)}°</div>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {subPaso < 6 ? (
                            <div className="flex justify-center pt-8">
                                <button
                                    onClick={() => setSubPaso(prev => prev + 1)}
                                    className="bg-white/5 hover:bg-white/10 text-white font-black px-8 py-3 rounded-xl border border-white/10 transition-all"
                                >
                                    Calcular {subPaso < 3 ? 'Módulo' : 'Ángulo'} <ChevronRight size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className="mt-12 p-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl animate-in zoom-in duration-1000">
                                <div className="bg-slate-950 rounded-[22px] p-10 text-center">
                                    <div className="flex items-center justify-center gap-2 text-emerald-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4">
                                        <CheckCircle2 size={18} /> Misión Cumplida
                                    </div>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Vector Resultante Final</p>
                                    <h4 className="text-5xl font-black text-white tracking-tighter mb-8">
                                        {resultante.magnitud.toFixed(2)}u <span className="text-primary mx-4 text-3xl">∠</span> {resultante.angulo.toFixed(2)}°
                                    </h4>
                                    <button
                                        onClick={() => setPasoActual(0)}
                                        className="text-slate-500 hover:text-white font-black text-[10px] uppercase tracking-widest border border-white/10 px-6 py-3 rounded-full hover:bg-white/5 transition-all"
                                    >
                                        Reiniciar Tutorial
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <section className="glass-panel p-10 md:p-16 min-h-[600px] relative overflow-hidden flex flex-col justify-center">
                {/* Adorno de fondo decorativo */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="relative z-10">
                    {renderPaso()}
                </div>
            </section>

            {/* Control Global de Pasos (Navegación inferior sutil) */}
            {pasoActual > 0 && (
                <div className="mt-10 flex justify-center gap-4 animate-in slide-in-from-bottom-2">
                    {[1, 2, 3].map(i => (
                        <button
                            key={i}
                            onClick={() => setPasoActual(i)}
                            className={`w-12 h-2 rounded-full transition-all duration-500 ${pasoActual === i ? 'bg-primary w-20' : 'bg-white/10 hover:bg-white/20'}`}
                            title={`Fase ${i}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Solucionador;
