
import React from 'react';
import { Lightbulb, MousePointer2, MoveRight, CornerDownRight } from 'lucide-react';

const PistasVectores = () => {
    const pistas = [
        {
            titulo: 'Colineales',
            des: 'Vectores que actúan en la misma línea de acción.',
            ej: 'Dibuja dos flechas una detrás de otra con el mismo ángulo (ej: 45° y 45°).',
            icono: <MoveRight className="text-emerald-400" size={18} />
        },
        {
            titulo: 'Ortogonales',
            des: 'Vectores independientes que forman un ángulo de 90°.',
            ej: 'Dibuja uno a 0° (derecha) y otro a 90° (arriba). Debe haber 90° de diferencia.',
            icono: <CornerDownRight className="text-blue-400" size={18} />
        },
        {
            titulo: 'Opuestos',
            des: 'Vectores con misma magnitud pero sentidos contrarios.',
            ej: 'Dibuja uno a 30° y el otro a 210° (30 + 180). Misma longitud.',
            icono: <MousePointer2 className="text-orange-400" size={18} rotate={180} />
        }
    ];

    return (
        <div className="glass-panel p-6 border-white/5 bg-slate-900/40 h-full flex flex-col space-y-6 overflow-y-auto">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="text-amber-400" size={20} />
                    <h3 className="text-lg font-black text-white tracking-tight">Pistas de Dibujo</h3>
                </div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest leading-loose">
                    Aprende a identificar y crear relaciones físicas
                </p>
            </div>

            <div className="space-y-4">
                {pistas.map((p, i) => (
                    <div key={i} className="bg-black/30 border border-white/5 p-4 rounded-2xl hover:border-white/10 transition-all hover:bg-white/[0.02]">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-white/5 rounded-xl">
                                {p.icono}
                            </div>
                            <h4 className="text-sm font-black text-white">{p.titulo}</h4>
                        </div>
                        <p className="text-slate-400 text-[10px] leading-relaxed mb-3">
                            {p.des}
                        </p>
                        <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5">
                            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-1">Tip:</span>
                            <p className="text-slate-500 text-[10px] italic leading-tight">
                                "{p.ej}"
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-auto pt-6 border-t border-white/5">
                <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
                    <p className="text-[10px] font-bold text-primary leading-relaxed">
                        Dato: El vector resultante siempre cerrará el polígono empezando en el origen.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PistasVectores;
