
export const aRadianes = (grados) => (grados * Math.PI) / 180;
export const aGrados = (radianes) => (radianes * 180) / Math.PI;

export const polarARectangular = (magnitud, angulo) => {
  const rad = aRadianes(angulo);
  return {
    x: magnitud * Math.cos(rad),
    y: magnitud * Math.sin(rad),
  };
};

export const rectangularAPolar = (x, y) => {
  const magnitud = Math.sqrt(x * x + y * y);
  let angulo = aGrados(Math.atan2(y, x));
  if (angulo < 0) angulo += 360;
  return { magnitud, angulo };
};

export const sumarVectores = (vectores) => {
  let sumX = 0;
  let sumY = 0;

  vectores.forEach((v) => {
    const { x, y } = polarARectangular(v.magnitud, v.angulo);
    sumX += x;
    sumY += y;
  });

  return {
    x: sumX,
    y: sumY,
    ...rectangularAPolar(sumX, sumY),
  };
};

export const detectarTipo = (v1, v2) => {
  const diffAngulo = Math.abs(v1.angulo - v2.angulo) % 360;
  
  if (diffAngulo === 0 || diffAngulo === 180) {
    if (v1.magnitud === v2.magnitud && diffAngulo === 180) return 'Vectores Opuestos';
    return 'Vectores Colineales';
  }
  
  if (diffAngulo === 90 || diffAngulo === 270) return 'Vectores Ortogonales';
  
  return null;
};
