# NoteMark

NoteMark es una aplicación para tomar notas simple y elegante construida con tecnologías web modernas. Utiliza Electron, React y TypeScript para proporcionar una experiencia multiplataforma fluida para los amantes de Markdown.

## Características

*   **Markdown Primero:** Escribe y organiza tus pensamientos en Markdown.
*   **Interfaz Simple:** Una interfaz de usuario limpia e intuitiva que no te estorba.
*   **Basado en Archivos:** Tus notas se guardan como archivos `.md` en tu máquina local, dándote control total.
*   **Multiplataforma:** Funciona en Windows, macOS y Linux.

## Cómo Empezar

Sigue estas instrucciones para tener una copia local funcionando para propósitos de desarrollo y pruebas.

### Prerrequisitos

Necesitas tener [Node.js](https://nodejs.org/) y npm instalados en tu sistema.

### Instalación

1.  Clona el repositorio en tu máquina local:
    ```sh
    git clone https://github.com/your-username/notemark.git
    ```
2.  Navega al directorio del proyecto:
    ```sh
    cd notemark
    ```
3.  Instala las dependencias:
    ```sh
    npm install
    ```

### Ejecutar la Aplicación

Para ejecutar la aplicación en modo de desarrollo con recarga en caliente (hot-reloading), usa el siguiente comando:

```sh
npm run dev
```

### Compilar la Aplicación

Puedes compilar la aplicación para tu plataforma específica usando uno de los siguientes comandos:

*   **Para Windows:**
    ```sh
    npm run build:win
    ```
*   **Para macOS:**
    ```sh
    npm run build:mac
    ```
*   **Para Linux:**
    ```sh
    npm run build:linux
    ```

Esto generará un paquete distribuible en el directorio `out`.

## Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.