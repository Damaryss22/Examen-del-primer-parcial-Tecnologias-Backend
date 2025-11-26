# 📘 README – Módulo de Dominio y API REST

## 📝 Proyecto: Aplicación para Servicio Web  
Implementación del módulo de dominio y la API REST basados en las entidades: *Venta, **Gasolina, **Cliente* y *Surtidor*, derivadas del flujo del examen.

---

## Pregunta 1 (25%) – Dominio + Módulo Completo

Se desarrollan las entidades y módulos de dominio siguiendo el flujo dado en el examen.

### ✔ Entidades Implementadas

### 1. *Cliente*
Representa al comprador asociado a una venta.

### 2. *Gasolina*
Tipos disponibles de combustible, cada uno con su precio.

### 3. *Surtidor*
Dispositivo asociado a la venta del combustible.

### 4. *Venta*
Entidad principal del flujo.  
Incluye relaciones hacia:
- Cliente → @ManyToOne
- Gasolina → @ManyToOne
- Surtidor → @ManyToOne

Todas las entidades fueron implementadas usando:
- @Entity()
- @PrimaryGeneratedColumn()
- @Column()
- Relación entre entidades (@ManyToOne, @OneToMany según el caso)
- Validaciones con class-validator

---

### ✔ DTOs
Para cada entidad se incluyen los DTO:

- CreateClienteDto, UpdateClienteDto
- CreateGasolinaDto, UpdateGasolinaDto
- CreateSurtidorDto, UpdateSurtidorDto
- CreateVentaDto, UpdateVentaDto

Todos contienen:
- Tipos estrictos
- Validadores
- Sin any, sin opcionales innecesarios, sin valores nulos

---

### ✔ Servicios
Cada entidad tiene un servicio con:
- Lógica de negocio
- Métodos CRUD típicos
- Uso del repositorio de TypeORM directamente (sin repositorios personalizados)

---

### ✔ Controladores
Cada entidad tiene su controlador con:

- Rutas REST limpias
- Uso de DTOs
- Manejo correcto de parámetros
- Buen uso de verbos HTTP

---

### ✔ Archivo del Módulo
Cada módulo incluye:
- Importación de TypeOrmModule.forFeature([Entidad])
- Controladores
- Servicios

---

### 🔒 Restricciones Cumplidas

- No se usan *Value Objects*
- No se definieron *Agregados*
- No se implementaron *repositorios personalizados*
- No se usó *UUID*
- No se usó *any*
- No se usó | null ni valores opcionales innecesarios
- No se usaron librerías externas a NestJS

---

## Pregunta 2 (25%) – API REST Completa para Todas las Entidades

Se implementó una *API REST completa* para:  
*Cliente, Gasolina, Surtidor y Venta*.

### ✔ CRUD por entidad

### 1. *Create (POST)*
- DTO de creación
- Validaciones
- Inserción en BD

### 2. *Read (GET)*
- Obtener todos
- Obtener por id
- Relaciones cargadas para la entidad Venta (cliente, gasolina y surtidor)
