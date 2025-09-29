import { Question } from './types';

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    title: "Parpadear un LED",
    description: "Escribe un sketch simple para hacer parpadear el LED incorporado (en el pin 13). Debería estar encendido durante un segundo y luego apagado durante un segundo, repetidamente.",
    template: `void setup() {
  // tu código de configuración aquí
}

void loop() {
  // tu código del bucle aquí
}`
  },
  {
    id: 2,
    title: "Leer una Entrada Digital",
    description: "Conecta un pulsador al pin 2. Escribe un sketch que encienda el LED incorporado (pin 13) solo cuando se presiona el botón.",
    template: `const int buttonPin = 2;
const int ledPin = 13;

void setup() {
  // tu código de configuración aquí
}

void loop() {
  // tu código del bucle aquí
}`
  },
  {
    id: 3,
    title: "Atenuar un LED con PWM",
    description: "Usando un pin con capacidad PWM (p. ej., pin 9), escribe un sketch para que un LED se encienda y apague suavemente (efecto fade). Usa un bucle 'for' para esto.",
    template: `const int ledPin = 9;

void setup() {
  // tu código de configuración aquí
}

void loop() {
  // tu código del bucle aquí
}`
  },
  {
    id: 4,
    title: "Leer un Sensor Analógico",
    description: "Imagina que un potenciómetro está conectado al pin analógico A0. Escribe un sketch para leer su valor e imprimirlo en el Monitor Serie. Inicializa la comunicación serial a 9600 baudios.",
    template: `const int sensorPin = A0;

void setup() {
  // tu código de configuración aquí
}

void loop() {
  // tu código del bucle aquí
}`
  },
    {
    id: 5,
    title: "Controlar LED con Potenciómetro",
    description: "Lee el valor de un potenciómetro en el pin A0 (0-1023) y úsalo para controlar el brillo de un LED en el pin 9 (0-255). Necesitarás mapear los valores.",
    template: `const int potPin = A0;
const int ledPin = 9;

void setup() {
  // tu código de configuración aquí
}

void loop() {
  // tu código del bucle aquí
}`
  },
    {
    id: 6,
    title: "Bucle For - Secuencia de Parpadeo",
    description: "Usando un bucle 'for', haz que el LED en el pin 13 parpadee exactamente 5 veces rápidamente cuando el programa comience. Después de los 5 parpadeos, debe permanecer apagado.",
    template: `const int ledPin = 13;

void setup() {
  // tu código de configuración aquí
  // El parpadeo debe ocurrir solo una vez.
}

void loop() {
  // Esto debería estar vacío.
}`
  },
    {
    id: 7,
    title: "Eco Serial",
    description: "Escribe un sketch que lea los datos entrantes del Monitor Serie y los devuelva (eco). Si el usuario envía 'hola', el Arduino debería devolver 'hola'.",
    template: `void setup() {
  // Inicia la comunicación serial a 9600 baudios
}

void loop() {
  // Comprueba si hay datos disponibles para leer
}`
  },
    {
    id: 8,
    title: "Función Simple",
    description: "Crea una función llamada 'blinkLed' que tome un entero 'delayTime' como argumento. La función debe hacer parpadear el LED en el pin 13 con el retardo dado. Llama a esta función desde el loop() con un retardo de 250ms.",
    template: `const int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
}

// Define tu función blinkLed aquí


void loop() {
  // Llama a tu función aquí
}`
  },
    {
    id: 9,
    title: "Array y LEDs",
    description: "Tienes 3 LEDs conectados a los pines 2, 3 y 4. Usa un array para almacenar estos números de pin. Escribe un sketch que itere a través del array para encender cada LED durante 500ms y luego apagarlo, uno tras otro.",
    template: `// Define un array para los pines de los LED

void setup() {
  // Usa un bucle para establecer todos los pines como OUTPUT
}

void loop() {
  // Usa un bucle para encender y apagar los LEDs en secuencia
}`
  },
    {
    id: 10,
    title: "If-Else-If",
    description: "Lee un valor analógico de A0. Si el valor es menor que 400, enciende un LED en el pin 2. Si está entre 400 y 800, enciende un LED en el pin 3. De lo contrario, enciende un LED en el pin 4. Solo un LED debe estar encendido a la vez.",
    template: `const int sensorPin = A0;
const int ledPin1 = 2;
const int ledPin2 = 3;
const int ledPin3 = 4;

void setup() {
  // Configura todos los pines de los LED como OUTPUT
}

void loop() {
  // Lee el sensor y usa la lógica if-else-if
}`
  }
];
