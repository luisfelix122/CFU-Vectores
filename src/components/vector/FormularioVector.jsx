
import React, { useState, useEffect } from 'react';
import { Plus, Check, X } from 'lucide-react';

const FormularioVector = ({ onAgregar, vectores, vectorEnEdicion, onCancelarEdicion }) => {
    const [nuevaMagnitud, setNuevaMagnitud] = useState(50);
    const [nuevoAngulo, setNuevoAngulo] = useState(30);

    useEffect(() => {
        if (vectorEnEdicion) {
            setNuevaMagnitud(vectorEnEdicion.magnitud);
            setNuevoAngulo(vectorEnEdicion.angulo);
        } else {
            setNuevaMagnitud(50);
            setNuevoAngulo(30);
        }
    }, [vectorEnEdicion]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nuevaMagnitud || isNaN(nuevaMagnitud)) return;
        onAgregar({
            id: vectorEnEdicion ? vectorEnEdicion.id : Date.now(),
            magnitud: parseFloat(nuevaMagnitud),
            angulo: parseFloat(nuevoAngulo),
            nombre: vectorEnEdicion ? vectorEnEdicion.nombre : `V${vectores.length + 1}`,
            color: vectorEnEdicion ? vectorEnEdicion.color : `hsl(${Math.random() * 360}, 75%, 65%)`
        });
    };

    return (
        <div className={`glass-panel p-8 space-y-6 border-white/5 bg-slate-900/40 shadow-2xl transition-all duration-500 ${vectorEnEdicion ? 'ring-2 ring-primary/50 translate-y-[-4px]' : ''}`}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <div className={`w-2 h-8 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] ${vectorEnEdicion ? 'bg-amber-400' : 'bg-primary'}`} />
                    <h3 className="text-2xl font-black text-white tracking-tight">
                        {vectorEnEdicion ? 'Editando Vector' : 'Captura de Datos'}
                    </h3>
                </div>
                {vectorEnEdicion && (
                    <button
                        onClick={onCancelarEdicion}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all"
                        title="Cancelar edición"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2 group">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Magnitud</label>
                    <div className="relative">
                        <input
                            type="number"
                            min="0"
                            step="0.1"
                            value={nuevaMagnitud}
                            onChange={(e) => setNuevaMagnitud(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white text-lg font-bold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-inner"
                            placeholder="0.00"
                        />
                        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 font-black text-[10px] uppercase">Unidades</span>
                    </div>
                </div>

                <div className="space-y-4 group">
                    <div className="flex justify-between items-end px-1">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Ángulo</label>
                        <span className="text-primary font-black text-sm">{nuevoAngulo}°</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="360"
                        value={nuevoAngulo}
                        onChange={(e) => setNuevoAngulo(e.target.value)}
                        className="w-full accent-primary h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer hover:bg-white/10 transition-colors"
                    />
                </div>

                <button
                    type="submit"
                    className={`w-full bg-gradient-to-br text-white font-black py-4 rounded-xl flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-wider ${vectorEnEdicion ? 'from-amber-500 to-orange-700 shadow-amber-500/20' : 'from-primary to-blue-700 shadow-primary/20'}`}
                >
                    {vectorEnEdicion ? (
                        <><Check size={18} strokeWidth={4} /> Guardar Cambios</>
                    ) : (
                        <><Plus size={18} strokeWidth={4} /> Registrar Vector</>
                    )}
                </button>
            </form>
        </div>
    );
};

export default FormularioVector;
