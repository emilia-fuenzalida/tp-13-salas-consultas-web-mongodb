# TP13 – Búsqueda y consulta de reservas desde la web y la API

## Descripción

Se amplió la aplicación de reservas del TP12 mediante la incorporación de funcionalidades de búsqueda, filtrado, ordenamiento y paginación de reservas, tanto desde la interfaz web como mediante la API REST.

Se mantuvieron las funcionalidades desarrolladas en los trabajos prácticos anteriores, incluyendo las operaciones CRUD, la modificación de estado, la eliminación de reservas, las validaciones y el manejo de errores.

La información se obtiene y consulta desde MongoDB, utilizando criterios de búsqueda validados antes de realizar las operaciones sobre la base de datos.

## Funcionalidades implementadas

- **Búsqueda por estudiante:** permite localizar reservas utilizando el nombre del estudiante, sin distinguir entre mayúsculas y minúsculas.
- **Filtro por sala:** permite mostrar únicamente las reservas correspondientes a una sala determinada.
- **Filtros combinados:** permite aplicar simultáneamente la búsqueda por estudiante y el filtro por sala.
- **Ordenamiento:** permite ordenar las reservas alfabéticamente por estudiante o por cantidad de personas, de menor a mayor y de mayor a menor.
- **Paginación:** permite dividir los resultados en páginas y seleccionar la cantidad de registros que se muestran por página.
- **Conservación de criterios:** los filtros y el ordenamiento se mantienen al navegar entre las páginas.
- **Búsquedas sin resultados:** muestra un mensaje informativo en la web y devuelve una lista vacía desde la API cuando no existen coincidencias.
- **Búsqueda de caracteres especiales:** los caracteres especiales se interpretan como texto literal y no como expresiones regulares.
- **Validación de parámetros:** se controlan los parámetros recibidos para evitar valores inválidos, repetidos o no permitidos.

## Rutas implementadas

### Rutas web

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/reservas` | Muestra el listado de reservas y permite realizar búsquedas, aplicar filtros, ordenar y paginar los resultados. |

Se incorporó un formulario de consulta que permite ingresar el nombre del estudiante, indicar la sala, seleccionar el criterio de ordenamiento y establecer la cantidad de registros por página.

### Rutas de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/reservas/consulta` | Permite buscar, filtrar, ordenar y paginar las reservas mediante parámetros de consulta. |
| `GET` | `/api/reservas` | Mantiene la consulta general de reservas implementada anteriormente. |
| `GET` | `/api/reservas/:id` | Permite consultar una reserva individual utilizando su identificador. |
| `PATCH` | `/api/reservas/:id` | Actualiza exclusivamente el estado de una reserva. |
| `DELETE` | `/api/reservas/:id` | Elimina una reserva utilizando su identificador. |

## Parámetros de consulta

El endpoint `/api/reservas/consulta` y el listado web `/reservas` admiten los siguientes parámetros:

| Parámetro | Descripción | Valor predeterminado |
|---|---|---|
| `q` | Texto para buscar por nombre del estudiante. | Vacío |
| `sala` | Nombre de la sala que se desea consultar. | Vacío |
| `orden` | Criterio de ordenamiento. | `estudiante` |
| `pagina` | Número de página que se desea consultar. | `1` |
| `limite` | Cantidad de reservas por página. | `2` |

### Criterios de ordenamiento

Se admiten los siguientes valores para el parámetro `orden`:

- `estudiante`: orden alfabético por nombre del estudiante.
- `personas-asc`: cantidad de personas de menor a mayor.
- `personas-desc`: cantidad de personas de mayor a menor.

### Ejemplos de consulta

**Búsqueda por estudiante:**

`/api/reservas/consulta?q=ana`

**Filtro por sala:**

`/api/reservas/consulta?sala=Sala%20Norte`

**Búsqueda combinada:**

`/api/reservas/consulta?q=ana&sala=Sala%20Norte`

**Ordenamiento descendente:**

`/api/reservas/consulta?orden=personas-desc`

**Paginación:**

`/api/reservas/consulta?pagina=2&limite=5`

## Validaciones

Se incorporaron controles para verificar:

- Que únicamente se reciban los parámetros permitidos: `q`, `sala`, `orden`, `pagina` y `limite`.
- Que los parámetros aparezcan una sola vez y sean valores de texto.
- Que el texto de búsqueda no supere los 60 caracteres.
- Que el nombre de la sala no supere los 80 caracteres.
- Que el criterio de ordenamiento corresponda a uno de los valores permitidos.
- Que `pagina` sea un número entero entre 1 y 1000.
- Que `limite` sea un número entero entre 1 y 20.

Cuando los parámetros recibidos no cumplen las condiciones establecidas, la aplicación rechaza la solicitud y devuelve el mensaje correspondiente.

También se implementó el escape de caracteres especiales en las búsquedas, evitando que el texto ingresado se interprete como una expresión regular.

## Manejo de errores y respuestas HTTP

Se incorporaron controles para distinguir los siguientes casos:

- **200 OK:** consulta realizada correctamente.
- **400 Bad Request:** cuando los parámetros de búsqueda son inválidos o el identificador de una reserva tiene un formato incorrecto.
- **404 Not Found:** cuando se consulta una reserva cuyo identificador tiene un formato válido, pero no existe en la base de datos.

En las consultas realizadas desde la API, las respuestas se devuelven en formato JSON, incluyendo los resultados y la información de paginación.

En las consultas web, los errores de parámetros se muestran mediante una vista HTML con el mensaje correspondiente.

## Estructura de la respuesta de la API

El endpoint de consulta devuelve un objeto JSON con la siguiente estructura:

- `datos`: listado de reservas que coinciden con los criterios de búsqueda.
- `pagina`: número de página actual.
- `limite`: cantidad máxima de registros por página.
- `total`: cantidad total de reservas encontradas.
- `paginas`: cantidad total de páginas disponibles.

Cuando no existen coincidencias, `datos` devuelve una lista vacía y los valores de `total` y `paginas` son cero.

## Pruebas realizadas

Se verificó el funcionamiento de las siguientes funcionalidades:

### Consultas desde la web

- Visualización del listado completo de reservas.
- Búsqueda por nombre del estudiante.
- Filtrado por sala.
- Combinación de criterios de búsqueda.
- Ordenamiento alfabético y por cantidad de personas.
- Navegación entre páginas.
- Conservación de los filtros al cambiar de página.
- Visualización de mensajes cuando no existen resultados.
- Rechazo de parámetros inválidos, repetidos o no permitidos.
- Búsqueda con caracteres especiales.

### Consultas desde la API

- Consulta general mediante `GET /api/reservas/consulta`.
- Búsqueda por estudiante.
- Filtrado por sala y combinación de filtros.
- Ordenamiento ascendente y descendente.
- Paginación y consulta de páginas posteriores.
- Búsquedas sin coincidencias.
- Pruebas con caracteres especiales como `A+B`, `.*` y `[`.
- Rechazo de parámetros inválidos, repetidos o no permitidos.
- Verificación de respuestas HTTP 400 ante solicitudes incorrectas.

### Compatibilidad con funcionalidades anteriores

- Consulta general mediante `GET /api/reservas`.
- Consulta individual mediante `GET /api/reservas/:id`.
- Validación del formato de los identificadores.
- Conservación de las operaciones de modificación de estado y eliminación de reservas.
- Verificación del funcionamiento de las funcionalidades desarrolladas en los trabajos prácticos anteriores.

Finalmente, se ejecutó `npm run check` y se verificó que el proyecto superara correctamente los controles de formato y análisis estático del código.

## Consideraciones técnicas

Las nuevas funcionalidades se implementaron mediante la incorporación de un middleware para interpretar y validar los criterios de búsqueda, servicios para realizar las consultas sobre MongoDB y controladores para gestionar las solicitudes web y de la API.

Se utilizaron:

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** gestión de rutas y solicitudes HTTP.
- **EJS:** renderizado de las vistas web.
- **MongoDB Atlas:** almacenamiento de las reservas.
- **Mongoose:** interacción con la base de datos.
- **Prettier y ESLint:** formato y análisis estático del código.

Se mantuvo la separación de responsabilidades entre rutas, controladores, middleware y servicios, reutilizando las funcionalidades existentes y evitando realizar consultas directas a MongoDB desde los controladores.

Se conservaron las funcionalidades heredadas de los trabajos prácticos anteriores, incluyendo las operaciones CRUD, la modificación de estado, la eliminación de reservas y las consultas existentes de la API.