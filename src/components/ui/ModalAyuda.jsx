
import React from 'react';
import { X, Calculator, Beaker, BookOpen, Info } from 'lucide-react';

const ModalAyuda = ({ isOpen, onClose, activeTab }) => {
    if (!isOpen) return null;

    const contenido = {
        calculadora: {
            titulo: 'Guía de la Calculadora',
            icono: <Calculator className="text-primary" />,
            pasos: [
                { t: 'Ingreso Manual', d: 'Escribe la magnitud (tamaño) y el ángulo (dirección 0-360°) del vector.' },
                { t: 'Registro', d: 'Presiona "Registrar Vector" para añadirlo al plano y a la lista global.' },
                { t: 'Gestión', d: 'Puedes editar un vector existente usando el icono ✏️ o borrarlo con 🗑️.' },
                { t: 'Componentes', d: 'Usa el interruptor de "Ver Componentes" para visualizar las sombras X e Y.' }
            ]
        },
        laboratorio: {
            titulo: 'Guía del Laboratorio',
            icono: <Beaker className="text-accent" />,
            pasos: [
                { t: 'Dibujo Directo', d: 'Haz clic en el centro del plano y arrastra hacia afuera para crear un vector.' },
                { t: 'Detección Automática', d: 'El sistema revisa tus vectores y te avisa si son colineales u ortogonales.' },
                { t: 'Retos Dinámicos', d: 'Acepta los retos de física para poner a prueba tu precisión al dibujar.' },
                { t: 'Limpieza', d: 'Usa "Formatear Escena" para despejar el campo de juego rápidamente.' }
            ]
        },
        solucionador: {
            titulo: 'Guía del Solucionador',
            icono: <BookOpen className="text-secondary" />,
            pasos: [
                { t: 'Proceso Analítico', d: 'Aquí verás el método paso a paso de descomposición rectangular.' },
                { t: 'Navegación', d: 'Usa los botones "Anterior" y "Siguiente" para recorrer las etapas del cálculo.' },
                { t: 'Transparencia Matemática', d: 'Cada paso muestra las fórmulas y los valores sustituidos para mayor claridad.' }
            ]
        }
    };

    const info = contenido[activeTab] || contenido.calculadora;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="glass-panel w-full max-w-xl bg-slate-900 border-white/10 shadow-2xl relative z-10 animate-in zoom-in duration-300 overflow-hidden">
                <div className="p-8">
                    <header className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                                {info.icono}
                            </div>
                            <h2 className="text-2xl font-black text-white">{info.titulo}</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all"
                        >
                            <X size={20} />
                        </button>
                    </header>

                    <div className="space-y-6">
                        {info.pasos.map((paso, i) => (
                            <div key={i} className="flex gap-4 group">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black text-slate-500 group-hover:border-primary/50 group-hover:text-primary transition-all">
                                    {i + 1}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm mb-1">{paso.t}</h4>
                                    <p className="text-slate-400 text-xs leading-relaxed">{paso.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 p-5 bg-primary/5 rounded-2xl border border-primary/20 flex items-center gap-4">
                        <Info className="text-primary flex-shrink-0" size={20} />
                        <p className="text-xs font-medium text-slate-300">
                            ¿Sabías que puedes ver la solución detallada en cualquier momento cambiando a la pestaña "Solucionador"?
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalAyuda;
