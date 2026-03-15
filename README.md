# TodoList

## Descripción
**TodoList** es una aplicación web sencilla y eficiente diseñada para gestionar tus tareas diarias. Su objetivo principal es ofrecer una interfaz limpia y amigable para agregar, visualizar y eliminar tareas, permitiendo a los usuarios mantener un registro de sus pendientes de manera organizada. La aplicación persiste los datos localmente, por lo que tus tareas no se perderán al recargar la página.

## Tecnologías Utilizadas
El proyecto está construido con un stack tecnológico moderno y ligero:

*   **HTML5:** Estructura semántica de la aplicación.
*   **CSS3 (Tailwind CSS):** Framework de utilidad para un diseño rápido, responsivo y moderno.
*   **JavaScript (Vanilla ES6+):** Lógica del lado del cliente para la interactividad y manipulación del DOM.
*   **LocalStorage:** Almacenamiento persistente de datos en el navegador.
*   **SweetAlert2:** Librería para alertas y diálogos de confirmación estéticos.
*   **Node.js & npm:** Gestión de dependencias y scripts de construcción.

## Instalación y Configuración

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd TodoList
    ```

2.  **Instalar dependencias:**
    Necesario para procesar los estilos de Tailwind CSS.
    ```bash
    npm install
    ```

3.  **Compilar estilos (Modo Desarrollo):**
    Este comando observará los cambios en tus archivos y reconstruirá el CSS automáticamente.
    ```bash
    npm run dev
    ```

4.  **Compilar estilos (Modo Producción):**
    Para generar un archivo CSS minificado y optimizado.
    ```bash
    npm run build
    ```

5.  **Ejecutar la aplicación:**
    Simplemente abre el archivo `src/index.html` en tu navegador web de preferencia.

## Uso

1.  **Agregar Tarea:** Escribe el nombre de tu tarea en el campo de texto y haz clic en el botón "Agregar".
2.  **Eliminar Tarea:** Haz clic en el botón rojo con el signo "-" junto a la tarea que deseas completar/eliminar. Se te pedirá confirmación.
3.  **Limpiar Todo:** Usa el botón "Limpiar todas la tareas" para borrar la lista completa. Esta acción es irreversible y pedirá confirmación.

## Estructura del Proyecto

```
TodoList/
├── src/
│   ├── assets/          # Imágenes e iconos
│   ├── css/             # Archivos de estilos fuente
│   ├── js/              # Lógica de la aplicación (app.js, helpers.js)
│   └── index.html       # Punto de entrada principal
├── dist/                # Archivos generados (CSS compilado)
├── tailwind.config.js   # Configuración de Tailwind
├── package.json         # Dependencias y scripts
└── README.md            # Documentación
```

## Recomendaciones para Escalar el Proyecto

Si deseas llevar este proyecto al siguiente nivel, aquí tienes algunas recomendaciones de ingeniería:

1.  **Migración a un Framework:**
    *   Considera migrar a **React**, **Vue** o **Svelte**. Esto facilitará el manejo del estado, la modularización de componentes y el mantenimiento a largo plazo a medida que la aplicación crezca.

2.  **Integración con Backend:**
    *   Actualmente, los datos viven en el navegador del usuario. Desarrollar una API REST o GraphQL (con **Node.js/Express**, **Python/FastAPI** o **Go**) permitiría sincronizar tareas entre múltiples dispositivos.
    *   Implementar una base de datos real como **PostgreSQL** o **MongoDB**.

3.  **Autenticación de Usuarios:**
    *   Implementar un sistema de Login/Registro (p.ej., **Auth0**, **Firebase Auth** o **JWT**) para que cada usuario tenga su propia lista de tareas privada y segura.

4.  **Testing:**
    *   **Unit Testing:** Agrega pruebas unitarias con **Jest** o **Vitest** para asegurar que la lógica de negocio (agregar/eliminar tareas) funcione correctamente.
    *   **E2E Testing:** Utiliza **Cypress** o **Playwright** para simular la interacción del usuario y prevenir regresiones visuales o funcionales.

5.  **Funcionalidades Avanzadas:**
    *   **Categorías y Etiquetas:** Permitir agrupar tareas por contexto (Trabajo, Personal, Compras).
    *   **Drag & Drop:** Implementar la funcionalidad de arrastrar y soltar para reordenar la prioridad de las tareas.
    *   **PWA (Progressive Web App):** Convertir la web en una PWA para permitir su instalación en móviles y funcionamiento offline.
