# VistaList - Asistente de Compras con IA

¡Bienvenido a VistaList! Una aplicación de lista de compras inteligente diseñada para simplificar tus compras y inspirarte en la cocina con sugerencias de recetas generadas por IA.

## 📜 Descripción General

VistaList no es solo una simple lista de compras. Es un asistente de cocina completo que te ayuda a:
- **Gestionar** tus listas de compras de manera eficiente.
- **Recibir sugerencias** de recetas creativas basadas en los ingredientes que ya tienes.
- **Diferenciar** entre usuarios normales y premium, ofreciendo funcionalidades exclusivas.
- **Compartir** tus listas con amigos y familiares.

La aplicación está construida con tecnologías web modernas, es completamente responsive y está preparada para ser empaquetada para tiendas de aplicaciones móviles.

## ✨ Características Principales

- **Gestión de Listas Inteligente**: Añade, edita, elimina y marca artículos como completados con una interfaz limpia y sencilla.
- **Motor de Recetas por IA (Función Premium)**:
    - Utiliza la potente API de Google Gemini para generar recetas al instante.
    - Analiza los ingredientes de tu lista para sugerir platos relevantes.
    - Incluye nombre, descripción, tiempo de preparación, tipo de cocina, ingredientes (detectando cuáles tienes y cuáles te faltan), instrucciones paso a paso y nivel de dificultad.
    - Localización de recetas al idioma de preferencia del usuario (inglés o español).
- **Sistema de Usuarios**:
    - Flujo de **registro e inicio de sesión**.
    - **Cuentas Premium**: Acceso ilimitado a la generación de recetas por IA y opciones avanzadas para compartir.
    - **Cuentas Normales**: Funcionalidad estándar de la lista de compras.
- **Compartir Listas**:
    - **Usuarios Normales**: Comparten un enlace de solo lectura a su lista.
    - **Usuarios Premium**: Desbloquean controles de permisos avanzados (ver, editar, colaborar) e invitaciones por correo electrónico.
- **Preparada para Móviles**:
    - Diseño completamente responsivo para una experiencia perfecta en cualquier dispositivo.
    - Configurada con **Capacitor** para una fácil compilación y despliegue en iOS y Android.

## 🚀 Tecnologías Utilizadas

- **Frontend**: Angular (v20+) con componentes Standalone y sin Zone.js.
- **Estado**: Angular Signals para una gestión de estado reactiva y eficiente.
- **Estilos**: Tailwind CSS para un diseño moderno y personalizable.
- **IA Generativa**: Google Gemini API (`gemini-2.5-flash`) para la creación de recetas.
- **Empaquetado Móvil**: Capacitor.

## 📦 Configuración del Proyecto Local

Sigue estos pasos para ejecutar el proyecto en tu máquina local.

### Prerrequisitos
- [Node.js](https://nodejs.org/) (versión 20.x o superior)
- Un editor de código como [Visual Studio Code](https://code.visualstudio.com/)

### Pasos de Instalación
1.  **Clona el repositorio (si aplica) o descomprime los archivos del proyecto.**

2.  **Instala las dependencias del proyecto:**
    ```bash
    npm install
    ```

3.  **Configura tu clave de API de Google Gemini:**
    - Crea un archivo `.env` en la raíz del proyecto.
    - Añade tu clave de API de la siguiente manera:
      ```
      API_KEY=TU_CLAVE_DE_API_AQUI
      ```
    - **Nota**: El proyecto funcionará sin una clave, pero la generación de recetas fallará.

4.  **Inicia el servidor de desarrollo:**
    ```bash
    npm start
    ```
    La aplicación se abrirá automáticamente en `http://localhost:4200`.

## 📱 Despliegue en Móviles (iOS y Android)

Gracias a Capacitor, convertir VistaList en una aplicación nativa es muy sencillo.

1.  **Construye la aplicación web para producción:**
    ```bash
    npm run build
    ```
    Esto generará los archivos estáticos en el directorio `dist/browser`.

2.  **Añade Capacitor al proyecto (si es la primera vez):**
    ```bash
    npm install @capacitor/core @capacitor/cli
    ```

3.  **Inicializa Capacitor:**
    El archivo `capacitor.config.json` ya está incluido en el proyecto. Este archivo le dice a Capacitor dónde encontrar los archivos web (`webDir`).

4.  **Añade las plataformas móviles que desees (iOS, Android):**
    ```bash
    # Para iOS (requiere macOS con Xcode)
    npx cap add ios

    # Para Android (requiere Android Studio)
    npx cap add android
    ```

5.  **Sincroniza tus archivos web con los proyectos nativos:**
    ```bash
    npx cap sync
    ```
    Este comando copia los archivos de `dist/browser` a las carpetas nativas correspondientes.

6.  **Abre, construye y ejecuta en el entorno de desarrollo nativo:**
    ```bash
    # Para iOS
    npx cap open ios

    # Para Android
    npx cap open android
    ```
    Esto abrirá Xcode o Android Studio, desde donde podrás compilar, ejecutar en un emulador o desplegar en un dispositivo físico.
