# El Pasillo

Muro interactivo para compartir preguntas de clase, avances de proyectos y avisos estudiantiles. Está hecho con JavaScript ES6, React y Vite. Firebase Authentication gestiona las cuentas y Cloud Firestore guarda los perfiles, las publicaciones y sus comentarios.

## Proyecto final

| Dato | Información |
| --- | --- |
| Estudiante | Maxwel Kenen Sael Soriano |
| Matrícula | 2025-1984 |
| Institución | Instituto Tecnológico de Las Américas (ITLA) |
| Carrera | Desarrollo de Software |
| Asignatura | Programación Web |
| Proyecto | Proyecto final · Opción 1, Muro Interactivo |

## Qué se puede hacer

| Consigna del profesor | Ampliaciones |
| --- | --- |
| Leer el muro sin cuenta | Cerrar sesión |
| Registrarse con usuario, clave, nombre y apellido | Editar publicaciones propias |
| Iniciar sesión con usuario y clave | Eliminar publicaciones propias con confirmación |
| Crear publicaciones con una sesión activa | Filtrar por tema |
| | Abrir una publicación mediante su enlace |
| | Leer comentarios como visitante y escribirlos con sesión |

Las publicaciones y los comentarios se cargan en páginas de ocho. Los nombres y apellidos se muestran como firma al publicar o comentar. La sesión se conserva al recargar la misma pestaña.

## Ejecutar en local

Usa Node.js 22.12 o posterior dentro de la serie 22, o Node.js 24 o posterior. El emulador de Firestore usa Java 21. En una terminal instala las dependencias y arranca Firebase.

```bash
npm ci
npm run emulators
```

En otra terminal, desde la misma carpeta, inicia Vite y abre la dirección que indique.

```bash
npm run dev
```

Sin variables de Firebase, Vite usa el proyecto local `demo-el-pasillo`. El muro comienza vacío. Puedes registrar una cuenta de prueba, iniciar sesión y publicar para comprobar el flujo completo.

```bash
npm run lint
npm run build
```

## Organización del código

| Ruta | Responsabilidad |
| --- | --- |
| [index.html](index.html) y [js/main.jsx](js/main.jsx) | Entrada de Vite y conexión de los casos de uso con sus repositorios |
| [js/ui/](js/ui/) y [css/](css/) | Vistas, formularios y estilos adaptables |
| [js/domain/](js/domain/) | Modelos y validaciones de publicaciones, comentarios y cuentas |
| [js/application/](js/application/) | Casos de uso y contratos por métodos |
| [js/infrastructure/firebase/](js/infrastructure/firebase/) | Adaptadores de Firebase Authentication y Firestore |
| [firestore.rules](firestore.rules) y [firestore.indexes.json](firestore.indexes.json) | Permisos e índice del filtro por tema |
| [img/](img/) | Capturas del emulador con datos de demostración |

La arquitectura por capas aplica los patrones **Repository** y **Adapter**, con **inyección de dependencias**. Por ejemplo, [EditarPublicacion](js/application/EditarPublicacion.js) recibe un repositorio por constructor, comprueba la autoría y valida el borrador. El [adaptador de Firestore](js/infrastructure/firebase/RepositorioPublicacionesFirestore.js) ejecuta la transacción. Esa separación aplica responsabilidad única, inversión de dependencias y contratos pequeños. Se puede sustituir el adaptador por uno que cumpla los mismos métodos sin cambiar el caso de uso.

[Publicacion](js/domain/Publicacion.js) y [Comentario](js/domain/Comentario.js) encapsulan su fecha. Los casos de uso abstraen las operaciones y los errores de dominio heredan de `Error`. Los repositorios se usan de forma polimórfica mediante contratos comprobados con dobles en pruebas de los casos de uso.

## Firebase para despliegue

Para usar Firebase en la nube, habilita Authentication con correo y contraseña y crea la base predeterminada de Cloud Firestore. Copia [.env.example](.env.example) a `.env.local` y completa la configuración de la aplicación web antes de compilar. Despliega las reglas y el índice desde el repositorio.

```bash
npx firebase-tools@15.38.1 deploy --only firestore:rules,firestore:indexes --project ID_PROYECTO
npm run build
```

El inicio de sesión convierte el usuario en un identificador interno de Authentication. La cuenta carece de correo de recuperación. Cuando se elimina una publicación, sus comentarios quedan inaccesibles desde la aplicación y sus documentos se conservan internamente en Firestore.

## Capturas

**Muro público en escritorio**

![Muro de publicaciones recientes con el índice de temas al lado](img/muro-escritorio.png)

**Filtro Proyectos en móvil**

![Muro en móvil con el filtro Proyectos seleccionado](img/muro-movil.png)

**Detalle de una publicación y conversación**

![Publicación abierta con formulario de comentario y respuestas](img/conversacion.png)

## Verificación

Con Firebase Local Emulator Suite se comprobaron las diez funcionalidades en el navegador, los casos de permisos, los conflictos de edición, los reintentos y la navegación básica con teclado. Pasaron la instalación limpia, el lint, la compilación y la auditoría de dependencias. Las capturas usan cuentas y contenido de demostración.
