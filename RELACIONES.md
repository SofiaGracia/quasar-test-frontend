# Justificación del modelo de relaciones entre Proyecto, Tarea y Empleado

## 1. Modelo de datos resultante

| Entidad | Campos relacionales |
|---|---|
| **Proyecto** | `empleadosIds: string[]`, `tareasIds: string[]` |
| **Empleado** | `proyectosIds: string[]`, `tareasIds: string[]` |
| **Tarea** | `empleadoId: string`, `projectId: string` |

Cada tarea pertenece a **un único proyecto** (`Task.projectId`) y puede estar asignada a **un único empleado** (`Task.empleadoId`). Las listas `tareasIds` en Proyecto y Empleado actúan como reflejo bidireccional de estas relaciones.

## 2. Decisiones de diseño

### 2.1. Relación Tarea-Proyecto: exclusividad

Una tarea pertenece a un solo proyecto. Esto se refleja en el campo `projectId` de la tarea y se sincroniza con `Proyecto.tareasIds`. Al asignar una tarea a un proyecto desde el formulario de proyecto, se actualiza automáticamente el `projectId` de la tarea y se elimina del `tareasIds` del proyecto anterior si lo hubiera.

**Justificación:** Una tarea representa una unidad de trabajo dentro de un contexto concreto. Permitir que una tarea perteneciera a varios proyectos generaría ambigüedad sobre su propósito y duplicaría la información sin beneficio real.

### 2.2. Relación Empleado-Proyecto: independiente de las tareas

La pertenencia de un empleado a un proyecto se gestiona de forma **exclusivamente manual** mediante los checkboxes en los formularios de proyecto y empleado. No se modifica automáticamente al asignar o desasignar tareas.

**Justificación:** Un empleado puede estar en un proyecto por razones que van más allá de las tareas que tiene asignadas (por ejemplo, roles de supervisión, reuniones, disponibilidad). Si la pertenencia al proyecto se modificara automáticamente al asignar tareas, se contaminaría esta relación con efectos colaterales difíciles de prever. Por ejemplo, eliminar una tarea no debería implicar que el empleado abandone el proyecto.

### 2.3. Asignación de tareas a empleados: bidireccional

Cuando se asigna una tarea a un empleado (desde el formulario de empleado o desde el formulario de tarea), se actualizan tanto `Task.empleadoId` como `Employee.tareasIds`. La desasignación también se refleja en ambos lados.

**Justificación:** Mantener la bidireccionalidad evita inconsistencias y permite consultar las tareas de un empleado tanto desde la entidad empleado como desde la tarea misma.

### 2.4. Eliminación de tareas: limpieza controlada

Al eliminar una tarea, se limpia su referencia en `Employee.tareasIds` y en `Project.tareasIds`, pero **no se modifica** la relación entre el empleado y el proyecto. El empleado conserva su pertenencia al proyecto independientemente de que la tarea se haya eliminado.

### 2.5. Asignación de proyecto a tarea: solo desde el formulario de proyecto

El formulario de tarea no permite seleccionar el proyecto. Las tareas solo se vinculan a un proyecto a través del formulario de proyecto, mediante checkboxes.

**Justificación:** Simplifica el flujo de creación de tareas y centraliza la asignación de proyecto en un único punto, evitando decisiones inconsistentes.

## 3. Resumen de invariantes

1. `Task.projectId = P` ↔ `P.tareasIds` contiene la tarea
2. `Task.empleadoId = E` ↔ `E.tareasIds` contiene la tarea
3. `E.proyectosIds` contiene `P` ↔ `P.empleadosIds` contiene `E` (gestión manual)
4. No existen las invariantes 1 y 2 sin la 3: un empleado puede tener tareas de un proyecto al que no pertenece (se muestra información pero no se fuerza la pertenencia)
5. Una tarea pertenece a exactamente un proyecto (o a ninguno)

## 4. Consecuencias

- **Consistencia**: las relaciones bidireccionales se mantienen sincronizadas en ambos extremos.
- **Predecibilidad**: las únicas relaciones que se modifican automáticamente son las que implican directamente a la entidad modificada.
- **Simplicidad**: no hay reglas ocultas que modifiquen relaciones no implicadas directamente en la acción del usuario.

## 5. Anotaciones.

Siguiendo el enunciado han surgido dudas y apuntes:

- Sería de ayuda que en la vista de lista de las Tareas se muestre el proyecto al que pertenecen.

- En el enunciado, en la definición de la estructura de datos, en la creación/edición de Proyectos el campo Empleado ha de ser obligatorio y debe contener al menos una tarea y en la creación/edición de Empleados se debe seleccionar al menos un proyecto y al menos una tarea. Esto resulta un problema al arrancar la aplicación sin datos de prueba. La decisión ha sido dejar los campos como opcionales e inyectar datos de prueba.

