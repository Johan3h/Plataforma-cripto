/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  // 'data' será el arreglo de precios que le enviaremos
  const prices = data as number[];
  
  if (prices.length === 0) return;

  // Cálculo de promedio móvil 
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
  
  // Cálculo de volatilidad simple 
  const max = Math.max(...prices);
  const min = Math.min(...prices);
  const volatility = max - min;

  // Devolvemos los resultados al hilo principal
  postMessage({ avg, volatility });
});