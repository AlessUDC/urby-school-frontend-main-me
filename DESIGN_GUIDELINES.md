# Urby College — Lineamientos de Diseño UI/UX y Estándares Modernos

Este documento sirve como la guía de estilo y memoria técnica para mantener la consistencia visual y de experiencia de usuario (UX/UI) en todo el panel administrativo de **Urby College**.

---

## 1. Entradas y Formularios (Inputs & Selects)

Para lograr una interfaz SaaS limpia y premium (tipo Stripe o Vercel), **todos los inputs y selectores** deben adherirse a los siguientes estándares implementados en los componentes globales:

* **Outlined con Corte de Borde:** La etiqueta flotante debe cortarse a través de la línea de borde superior cuando el campo tiene foco o tiene un valor. Esto evita el look "crammed" (amontonado) dentro de la caja de texto.
  * *Implementación:* `absolute text-sm bg-surface px-1.5 start-3 transform -translate-y-4 scale-75 top-2` con transiciones de Tailwind.
* **Altura Compacta:** Los inputs deben tener una altura final de **46px** (usando `py-3 px-4`) en lugar de los 56px tradicionales de Material Design clásico.
* **Bordes Redondeados Modernos:** Utilizar siempre un radio de borde de **12px (`rounded-xl`)** para suavizar las esquinas.
* **Halo de Foco Suave:** En lugar de anillos gruesos de un solo color sólido, aplicar sombras difuminadas con baja opacidad en el foco:
  * *Tailwind:* `focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue`

---

## 2. Estructura y Distribución de Retículas (Grids & Layouts)

* **Sin Anidamiento de Tarjetas (Evitar Double Bordering):** 
  * Dado que la interfaz principal ya utiliza una tarjeta base (`bg-surface border border-brand-gray-border rounded-lg shadow-sm`), **no se deben incluir tarjetas adicionales con bordes grises dentro de los pasos o secciones**.
  * En su lugar, utiliza divisores horizontales ligeros (`border-b border-brand-gray-border/60 pb-2`) y espacios en blanco (`space-y-6`).
* **Alineación Homogénea de Campos:** 
  * Los campos deben seguir un flujo lógico y alineado horizontal y verticalmente.
  * Agrupar en grillas responsivas de **2 o 3 columnas** (`grid grid-cols-1 sm:grid-cols-2 gap-4`), y asegurar que los campos anchos o advertencias abarquen la totalidad del ancho del contenedor (`sm:col-span-2` o `col-span-3`).
* **División Formulario / Resumen (7/12 y 5/12):**
  * Para pantallas medianas y grandes, dividir el área de acción y el área de resumen lateral utilizando una proporción de **7 columnas para el formulario** y **5 columnas para el ticket/resumen** (`lg:grid-cols-12` -> `lg:col-span-7` y `lg:col-span-5`).

---

## 3. Resúmenes de Cobro y Facturación (Receipts / Tickets)

* **Look & Feel Térmico Moderno:**
  * Usar fondos alternativos suaves como `bg-brand-gray-bg/35` para contrastar con el fondo blanco de los formularios.
  * Bordes redondeados consistentes (`rounded-2xl`).
  * Líneas punteadas elegantes para separar totales (`border-t border-dashed border-brand-gray-border/80`).
  * Detalle de conceptos ordenados de manera justificada (`flex justify-between`).
  * Badge de estado superior de alta visibilidad pero tonos suaves (`bg-emerald-100 text-emerald-800` o `bg-amber-100 text-amber-800`).

---

## 4. Paleta de Colores y Estados

Utilizar exclusivamente las variables del sistema definidas en `@theme` en `index.css`:
* **Tema Principal:** `brand-blue` (`#0055B8`), `brand-gray-dark`, `brand-gray-light`, `brand-gray-border`.
* **Módulo Matrícula:** `module-matricula` (`#93D500`) para barras de acento y badges.
* **Indicadores de Estado:** `state-active` / `state-danger` para flujos críticos.
