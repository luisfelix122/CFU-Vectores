
import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';

const ListaVectores = ({ vectores, onEliminar, onEditar }) => {
    return (
        <div className="flex-1 min-h-0 flex flex-col mt-6">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-2">Vectores en Escena</h3>
            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1 max-h-[300px]">
                {vectores.length === 0 ? (
                    <div className="glass-panel p-8 flex flex-col items-center justify-center border-dashed border-white/10 opacity-30">
                        <p className="text-slate-500 text-sm font-medium italic">Sin vectores</p>
                    </div>
                ) : (
                    vectores.map((v) => (
                        <div
                            key={v.id}
                            className="group flex items-center justify-between bg-slate-900/40 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all hover:bg-white/5 shadow-lg"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-3.5 h-3.5 rounded-full shadow-lg" style={{ backgroundColor: v.color, boxShadow: `0 0 10px ${v.color}50` }}></div>
                                <div>
                                    <span className="text-white font-bold block leading-none mb-1 text-sm">{v.nombre}</span>
                                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-wider">{v.magnitud}u <span className="text-slate-800 mx-1">/</span> {v.angulo}°</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => onEditar(v.id)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary/70 hover:bg-primary hover:text-white transition-all duration-300"
                                    title="Editar vector"
                                >
                                    <Edit3 size={12} />
                                </button>
                                <button
                                    onClick={() => onEliminar(v.id)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 text-red-400/70 hover:bg-red-500 hover:text-white transition-all duration-300"
                                    title="Eliminar vector"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ListaVectores;
