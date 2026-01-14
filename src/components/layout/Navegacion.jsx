
import React from 'react';
import { Calculator, Beaker, BookOpen } from 'lucide-react';

const Navegacion = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'calculadora', label: 'Calculadora', icon: Calculator, color: 'text-primary' },
        { id: 'laboratorio', label: 'Laboratorio', icon: Beaker, color: 'text-accent' },
        { id: 'solucionador', label: 'Solucionador', icon: BookOpen, color: 'text-secondary' },
    ];

    return (
        <nav className="flex justify-center pt-8 pb-4 px-6 bg-transparent relative z-50">
            <div className="flex bg-slate-900/40 backdrop-blur-2xl p-2 rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative">
                {/* Indicador de fondo animado */}
                <div
                    className="absolute h-[calc(100%-16px)] top-2 transition-all duration-500 ease-out bg-white/10 rounded-xl"
                    style={{
                        width: `${100 / tabs.length}%`,
                        left: `${(tabs.findIndex(t => t.id === activeTab) * 100) / tabs.length}%`,
                        opacity: 1
                    }}
                />

                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`
                relative flex items-center gap-3 px-8 py-3 rounded-xl transition-all duration-300 z-10
                ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}
              `}
                        >
                            <Icon size={20} className={`transition-transform duration-500 ${isActive ? `${tab.color} scale-110` : 'text-slate-500'}`} />
                            <span className="font-bold tracking-tight">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default Navegacion;
