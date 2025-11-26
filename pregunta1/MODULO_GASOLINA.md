# Módulo de Gasolinera - NestJS

## Descripción
Módulo completo para la gestión de una gasolinera que incluye tres entidades principales: **Cliente**, **Surtidor** y **Gasolina** (ventas).

## Arquitectura del Módulo

### Entidades

#### 1. Cliente (`cliente.entity.ts`)
Gestiona la información de los clientes de la gasolinera.

**Campos principales:**
- `id`: Identificador único
- `nombres`, `apellidos`: Datos personales
- `documentoIdentidad`: DNI/Cédula (único)
- `email`: Correo electrónico (único)
- `telefono`: Número de contacto
- `direccion`: Dirección del cliente
- `tipoCliente`: REGULAR | PREMIUM | CORPORATIVO
- `saldoAcumulado`: Total gastado acumulado
- `puntosLealtad`: Puntos del programa de fidelidad
- `activo`: Estado del cliente
- `fechaRegistro`, `fechaActualizacion`: Auditoría

**Relaciones:**
- `OneToMany` con Gasolina (ventas realizadas)

#### 2. Surtidor (`surtidor.entity.ts`)
Representa los surtidores de combustible de la gasolinera.

**Campos principales:**
- `id`: Identificador único
- `codigo`: Código del surtidor (único)
- `tipoCombustible`: GASOLINA_REGULAR | GASOLINA_PREMIUM | DIESEL | GAS_NATURAL
- `estado`: DISPONIBLE | EN_USO | MANTENIMIENTO | FUERA_DE_SERVICIO
- `capacidadMaxima`: Capacidad total en litros
- `nivelActual`: Nivel actual de combustible
- `precioPorLitro`: Precio por litro
- `ubicacion`: Ubicación física
- `activo`: Estado operativo
- `fechaInstalacion`, `fechaActualizacion`: Auditoría

**Relaciones:**
- `OneToMany` con Gasolina (ventas realizadas)

#### 3. Gasolina (`gasolina.entity.ts`)
Registra las ventas de combustible (tabla intermedia con datos adicionales).

**Campos principales:**
- `id`: Identificador único
- `litrosVendidos`: Cantidad de litros
- `precioUnitario`: Precio por litro al momento de la venta
- `montoTotal`: Total de la venta (calculado)
- `metodoPago`: EFECTIVO | TARJETA_DEBITO | TARJETA_CREDITO | TRANSFERENCIA
- `estado`: PENDIENTE | COMPLETADA | CANCELADA
- `observaciones`: Notas adicionales
- `puntosGanados`: Puntos de lealtad generados (calculado)
- `fechaVenta`: Fecha y hora de la transacción

**Relaciones:**
- `ManyToOne` con Cliente
- `ManyToOne` con Surtidor

### DTOs

Cada entidad tiene sus DTOs de creación y actualización:

- `CreateClienteDto` / `UpdateClienteDto`
- `CreateSurtidorDto` / `UpdateSurtidorDto`
- `CreateGasolinaDto` / `UpdateGasolinaDto`

### Servicios

#### ClienteService
**Métodos principales:**
- `create()`: Crear nuevo cliente con validaciones
- `findAll()`: Listar todos los clientes
- `findOne()`: Buscar cliente por ID
- `update()`: Actualizar datos del cliente
- `remove()`: Eliminar cliente
- `agregarPuntos()`: Sumar puntos de lealtad
- `actualizarSaldo()`: Actualizar saldo acumulado

**Lógica de negocio:**
- Validación de email
- Validación de campos requeridos
- Inicialización de valores por defecto

#### SurtidorService
**Métodos principales:**
- `create()`: Crear nuevo surtidor
- `findAll()`: Listar todos los surtidores
- `findDisponibles()`: Listar surtidores disponibles
- `findOne()`: Buscar surtidor por ID
- `update()`: Actualizar surtidor
- `remove()`: Eliminar surtidor
- `cambiarEstado()`: Cambiar estado del surtidor
- `reabastecer()`: Reabastecer combustible
- `verificarDisponibilidad()`: Verificar si hay combustible suficiente
- `descontarCombustible()`: Descontar litros vendidos

**Lógica de negocio:**
- Validación de capacidad máxima vs nivel actual
- Control de estados del surtidor
- Verificación de disponibilidad antes de venta

#### GasolinaService
**Métodos principales:**
- `create()`: Registrar nueva venta
- `findAll()`: Listar todas las ventas
- `findOne()`: Buscar venta por ID
- `findByCliente()`: Ventas por cliente
- `findBySurtidor()`: Ventas por surtidor
- `findByFecha()`: Ventas en rango de fechas
- `update()`: Actualizar venta (limitado)
- `remove()`: Eliminar venta
- `cancelarVenta()`: Cancelar venta con motivo
- `obtenerTotalVentas()`: Total de ventas
- `obtenerEstadisticas()`: Estadísticas de ventas

**Lógica de negocio:**
- Cálculo automático del monto total (litros × precio)
- Cálculo de puntos de lealtad (1 punto por cada 10 unidades monetarias)
- Validación de integridad referencial (cliente y surtidor deben existir)
- Restricción: no se pueden modificar litros o precios de ventas registradas
- Validación de rangos de fechas

### Controladores

#### ClienteController
**Endpoints:**
- `POST /cliente` - Crear cliente
- `GET /cliente` - Listar clientes
- `GET /cliente/:id` - Obtener cliente
- `PATCH /cliente/:id` - Actualizar cliente
- `DELETE /cliente/:id` - Eliminar cliente
- `POST /cliente/:id/puntos` - Agregar puntos
- `PATCH /cliente/:id/saldo` - Actualizar saldo

#### SurtidorController
**Endpoints:**
- `POST /surtidor` - Crear surtidor
- `GET /surtidor` - Listar surtidores
- `GET /surtidor/disponibles` - Listar disponibles
- `GET /surtidor/:id` - Obtener surtidor
- `PATCH /surtidor/:id` - Actualizar surtidor
- `DELETE /surtidor/:id` - Eliminar surtidor
- `PATCH /surtidor/:id/estado` - Cambiar estado
- `POST /surtidor/:id/reabastecer` - Reabastecer
- `GET /surtidor/:id/disponibilidad/:litros` - Verificar disponibilidad

#### GasolinaController
**Endpoints:**
- `POST /gasolina` - Registrar venta
- `GET /gasolina` - Listar ventas
- `GET /gasolina/estadisticas` - Obtener estadísticas
- `GET /gasolina/total-ventas` - Total de ventas
- `GET /gasolina/cliente/:clienteId` - Ventas por cliente
- `GET /gasolina/surtidor/:surtidorId` - Ventas por surtidor
- `GET /gasolina/fecha` - Ventas por fecha
- `GET /gasolina/:id` - Obtener venta
- `PATCH /gasolina/:id` - Actualizar venta
- `DELETE /gasolina/:id` - Eliminar venta
- `POST /gasolina/:id/cancelar` - Cancelar venta

## Relaciones entre Entidades

```
Cliente (1) ──────< (N) Gasolina (N) >────── (1) Surtidor
```

- Un **Cliente** puede tener muchas **Ventas** (Gasolina)
- Un **Surtidor** puede tener muchas **Ventas** (Gasolina)
- Una **Venta** pertenece a un **Cliente** y a un **Surtidor**

## Flujo de Negocio

### Proceso de Venta
1. Verificar que el cliente existe
2. Verificar que el surtidor está disponible
3. Verificar que hay combustible suficiente
4. Calcular monto total (litros × precio unitario)
5. Calcular puntos de lealtad
6. Registrar la venta
7. Descontar combustible del surtidor
8. Actualizar saldo acumulado del cliente
9. Agregar puntos al cliente

### Gestión de Surtidores
- Control de estados (disponible, en uso, mantenimiento)
- Seguimiento de nivel de combustible
- Reabastecimiento periódico
- Actualización de precios

### Gestión de Clientes
- Programa de lealtad con puntos
- Seguimiento de compras acumuladas
- Diferentes tipos de cliente (regular, premium, corporativo)

## Consideraciones Técnicas

- **TypeORM**: Se usan decoradores de TypeORM para las entidades
- **Validaciones**: Validaciones en los servicios antes de operaciones
- **Cascada**: Eliminación en cascada de ventas al eliminar cliente/surtidor
- **Exportación de Servicios**: Los módulos exportan sus servicios para uso cruzado
- **Estados**: Uso de enums para estados y tipos
- **Auditoría**: Campos de fecha de creación y actualización automáticos

## Próximos Pasos (Para implementación completa)

1. **Configurar TypeORM** en `app.module.ts`
2. **Crear base de datos** y tablas
3. **Implementar repositorios** en los servicios
4. **Agregar validaciones** con class-validator
5. **Implementar autenticación** y autorización
6. **Agregar logs** y manejo de errores
7. **Crear tests unitarios** y de integración
8. **Documentar con Swagger**
