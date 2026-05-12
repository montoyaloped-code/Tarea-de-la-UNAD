const startBtn = document.getElementById('startBtn');
const status = document.getElementById('status');
const box = document.getElementById('box');

// 1. Interactividad básica
box.addEventListener('click', () => {
    box.innerText = "¡Impacto!";
    setTimeout(() => box.innerText = "Interactúame", 1000);
});

// 2. Simulación de Concurrencia (Web Worker)
// Creamos el worker mediante un Blob para tener todo en un solo archivo si es necesario
const workerCode = `
    self.onmessage = function() {
        let i = 0;
        while(i < 1000000000) { i++; } // Simula tarea pesada de CPU
        postMessage("Proceso Finalizado");
    }
`;

const blob = new Blob([workerCode], { type: 'application/javascript' });
const worker = new Worker(URL.createObjectURL(blob));

startBtn.addEventListener('click', () => {
    status.innerText = "Estado: Ejecutando proceso pesado en hilo secundario...";
    startBtn.disabled = true;
    
    // Mandamos la tarea al hilo secundario
    worker.postMessage("start");
});

worker.onmessage = function(e) {
    status.innerText = "Estado: " + e.data;
    startBtn.disabled = false;
    alert("La tarea concurrente terminó sin bloquear la interfaz.");
};