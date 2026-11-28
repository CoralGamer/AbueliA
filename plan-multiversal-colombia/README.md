# AbueliA — Plan Multiversal Colombia (Catálogo de Edades + PWA Interactiva)

Esta carpeta es la **sección de Miguel Ángel Peralta Cano** dentro del repositorio AbueliA. Es independiente de los planes del Equipo DNS y del Grupo 1A, que están en la raíz y en `docs/`. Propone un **Plan Multiversal para Colombia**, centrado en las **personas mayores (60–79 y 80+)** y con un **Catálogo de Edades** (`8–12`, `13–24`, `25–59`, `60–79`, `80+`).

## Documentos para Evaluación

0. **[PLAN_INTEGRACION_COLOMBIA.md](./PLAN_INTEGRACION_COLOMBIA.md)**  
   Conecta esta sección con el resto del repositorio (Sesión Express, Programa de 4 semanas, plan DNS y Grupo 1A) y lista las decisiones pendientes.

1. **[plan_de_implementacion_multiversal_colombia.md](../planes_de_implementacion/plan_de_implementacion_multiversal_colombia.md)**  
   Estrategia integral adaptada a las dificultades reales de la población colombiana (datos móviles prepago, conectividad intermitente, celulares Android de gama de entrada, accesibilidad visual/motriz, voz pausada en español y prevención de fraudes digitales locales), despliegue territorial y KPIs.
2. **[COMPARATIVA_INTERNACIONAL.md](./COMPARATIVA_INTERNACIONAL.md)**  
   Análisis detallado de planes y programas de educación e inclusión en IA de **China** (*AI + Education* / *Silver Economy*), **Chile** (*Política Nacional de IA* / *UNESCO–CENIA* / *Conecta Mayor UC*), **México** (*ANIA* / *INAPAM* / *UNAM*) y **Estados Unidos** (*National AI Literacy Day* / *Senior Planet OATS de AARP*), contrastando cómo **AbueliA** resuelve sus brechas para Colombia.

## Prototipo Interactivo Incluido (PWA Offline-First)

- **Barra de Accesibilidad Senior-First (`src/components/AccessibilityBar.tsx`):** Cambio en vivo de rango de edad, ampliación tipográfica (`Letra +` / `Letra ++`), **Alto Contraste**, **Lectura en Voz Alta (`es-CO`)** y **Modo Acompañante**.
- **5 Universos Colombianos (`src/data/multiverseCatalog.ts`):** *Escudo Anti-Estafas*, *Salud y Trámites Claros*, *Hogar, Recetario y Jardinería (Regla de la Cafetería)*, *Campo, Barrio y Emprendimiento*, y *Creatividad, Historia y Memoria*.
- **3 Simuladores "Sin Miedo" (`src/components/interactives/`):** Detector *¿Real o Trampa?*, Constructor Visual de Instrucciones en 3 Toques y Caja de Arena Conversacional Segura.

### Comandos Rápidos

```bash
npm install
npm run dev      # Servidor interactivo local
npm test         # Pruebas unitarias y de accesibilidad (Vitest)
npm run build    # Compilación de producción PWA Offline-First
```
