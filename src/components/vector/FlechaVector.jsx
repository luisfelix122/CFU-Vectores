
import React from 'react';
import { Arrow, Text, Group } from 'react-konva';

const FlechaVector = ({ x, y, magnitud, angulo, color = '#3b82f6', nombre, esInteractivo = false, onDragEnd }) => {
    // Convertimos ángulo de grados a radianes para Konva si es necesario, 
    // pero Konva Arrow usa puntos.
    const rad = (angulo * Math.PI) / 180;
    const escala = 2; // Factor de escala para visualización
    const dx = magnitud * escala * Math.cos(rad);
    const dy = -magnitud * escala * Math.sin(rad); // Konva Y es hacia abajo, así que invertimos

    return (
        <Group
            x={x}
            y={y}
            draggable={esInteractivo}
            onDragEnd={(e) => {
                if (onDragEnd) {
                    const newX = e.target.x();
                    const newY = e.target.y();
                    onDragEnd(newX, newY);
                }
            }}
        >
            <Arrow
                points={[0, 0, dx, dy]}
                pointerLength={8}
                pointerWidth={8}
                fill={color}
                stroke={color}
                strokeWidth={2.5}
            />
            <Text
                text={`${nombre || ''}`}
                x={dx}
                y={dy - 15}
                fill="white"
                fontSize={12}
                fontStyle="bold"
            />
        </Group>
    );
};

export default FlechaVector;
