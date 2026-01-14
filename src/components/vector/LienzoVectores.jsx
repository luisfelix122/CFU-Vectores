
import React, { useState, useEffect, useRef } from 'react';
import { Stage, Layer, Line, Group, Circle } from 'react-konva';
import FlechaVector from './FlechaVector';
import { rectangularAPolar } from '../../utils/matematicas';

const LienzoVectores = ({ vectores, resultante, modo = 'manual', onVectorUpdate, verComponentes = false }) => {
  const [dimensiones, setDimensiones] = useState({ width: 0, height: 0 });
  const [dibujando, setDibujando] = useState(null); // { x, y } de donde termina el mouse
  const containerRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      setDimensiones({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight,
      });
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        setDimensiones({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const centerX = dimensiones.width / 2;
  const centerY = dimensiones.height / 2;
  const escala = 2;

  const handleMouseDown = (e) => {
    if (modo !== 'laboratorio') return;
    setDibujando({ x: centerX, y: centerY });
  };

  const handleMouseMove = (e) => {
    if (!dibujando || modo !== 'laboratorio') return;
    const stage = stageRef.current;
    const pointerPos = stage.getPointerPosition();
    setDibujando({ x: pointerPos.x, y: pointerPos.y });
  };

  const handleMouseUp = () => {
    if (!dibujando || modo !== 'laboratorio') return;
    
    // Calcular magnitud y ángulo del punto final respecto al centro
    const dx = (dibujando.x - centerX) / escala;
    const dy = -(dibujando.y - centerY) / escala; // Invertido para física
    
    const { magnitud, angulo } = rectangularAPolar(dx, dy);
    
    if (magnitud > 5) {
      onVectorUpdate({
        id: Date.now(),
        magnitud: parseFloat(magnitud.toFixed(1)),
        angulo: parseFloat(angulo.toFixed(1)),
        nombre: `V${vectores.length + 1}`,
        color: `hsl(${Math.random() * 360}, 75%, 65%)`
      });
    }
    
    setDibujando(null);
  };

  const renderGrid = () => {
    const lines = [];
    const step = 40;
    const opacity = 0.05;
    for (let i = 0; i < dimensiones.width / step; i++) {
      lines.push(<Line key={`v-${i}`} points={[i * step, 0, i * step, dimensiones.height]} stroke="white" strokeWidth={1} opacity={opacity} />);
    }
    for (let i = 0; i < dimensiones.height / step; i++) {
      lines.push(<Line key={`h-${i}`} points={[0, i * step, dimensiones.width, i * step]} stroke="white" strokeWidth={1} opacity={opacity} />);
    }
    return lines;
  };

  const renderComponentes = (v, color) => {
    if (!verComponentes || !v) return null;
    const rad = (v.angulo * Math.PI) / 180;
    const dx = v.magnitud * escala * Math.cos(rad);
    const dy = -v.magnitud * escala * Math.sin(rad);
    return (
      <Group key={`comp-${v.id || 'res'}`}>
        <Line points={[centerX, centerY, centerX + dx, centerY]} stroke={color} strokeWidth={1.5} dash={[6, 4]} opacity={0.3} />
        <Line points={[centerX + dx, centerY, centerX + dx, centerY + dy]} stroke={color} strokeWidth={1.5} dash={[6, 4]} opacity={0.3} />
      </Group>
    );
  };

  return (
    <div 
      ref={containerRef} 
      className={`w-full h-full min-h-[500px] canvas-container relative overflow-hidden rounded-3xl border border-white/5 shadow-inner ${modo === 'laboratorio' ? 'cursor-crosshair' : ''}`}
    >
      <Stage 
        width={dimensiones.width} 
        height={dimensiones.height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        ref={stageRef}
      >
        <Layer>
          {renderGrid()}
          
          <Line points={[0, centerY, dimensiones.width, centerY]} stroke="white" strokeWidth={1} opacity={0.15} />
          <Line points={[centerX, 0, centerX, dimensiones.height]} stroke="white" strokeWidth={1} opacity={0.15} />
          
          {[100, 200].map(radius => (
            <Circle key={radius} x={centerX} y={centerY} radius={radius} stroke="white" strokeWidth={1} opacity={0.03} />
          ))}

          <Circle x={centerX} y={centerY} radius={4} fill="white" opacity={0.4} />

          {/* Componentes */}
          {vectores.map((v) => renderComponentes(v, v.color || '#3b82f6'))}
          {resultante && resultante.magnitud > 0 && renderComponentes(resultante, '#ef4444')}

          {/* Vectores guardados */}
          {vectores.map((v, i) => (
            <FlechaVector
              key={v.id || i}
              x={centerX}
              y={centerY}
              magnitud={v.magnitud}
              angulo={v.angulo}
              nombre={v.nombre || `V${i+1}`}
              color={v.color || '#3b82f6'}
              esInteractivo={false}
            />
          ))}

          {/* Vector que se está dibujando actualmente */}
          {dibujando && (
            <Line
              points={[centerX, centerY, dibujando.x, dibujando.y]}
              stroke="white"
              strokeWidth={2}
              dash={[5, 2]}
              opacity={0.6}
            />
          )}

          {/* Resultante */}
          {resultante && resultante.magnitud > 0 && !dibujando && (
            <FlechaVector
              x={centerX}
              y={centerY}
              magnitud={resultante.magnitud}
              angulo={resultante.angulo}
              nombre="R"
              color="#ef4444"
              esInteractivo={false}
            />
          )}
        </Layer>
      </Stage>
      
      <div className="absolute top-1/2 left-8 -translate-y-1/2 text-white/10 text-[10px] font-black tracking-widest uppercase rotate-90">Oeste</div>
      <div className="absolute top-1/2 right-8 -translate-y-1/2 text-white/10 text-[10px] font-black tracking-widest uppercase rotate-90">Este</div>
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white/10 text-[10px] font-black tracking-widest uppercase">Norte</div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/10 text-[10px] font-black tracking-widest uppercase">Sur</div>
      
      {modo === 'laboratorio' && !dibujando && vectores.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-white/50 animate-pulse text-sm font-bold uppercase tracking-widest">
            Haz clic y arrastra para crear un vector
          </div>
        </div>
      )}
    </div>
  );
};

export default LienzoVectores;
