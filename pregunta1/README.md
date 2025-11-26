# Sistema de Empleo Dominio

Dominio para gestión de ofertas de empleo y postulaciones.

## Entidades

### 1. Usuario (User)
Representa tanto postulantes como empresas.
- **Tipo**: POSTULANTE o EMPRESA
- **Campos comunes**: nombres, apellidos, email, password, telefono, direccion
- **Campos POSTULANTE**: documentoIdentidad, fechaNacimiento, cv, habilidades
- **Campos EMPRESA**: razonSocial, ruc, sector, descripcion

### 2. Categoría (Category)
Categorías de ofertas de empleo.
- nombre, descripcion, icono, activo

### 3. Oferta de Empleo (JobOffer)
Ofertas publicadas por empresas.
- titulo, descripcion, requisitos, salario
- tipoContrato (INDEFINIDO, TEMPORAL, PRACTICAS)
- modalidad (PRESENCIAL, REMOTO, HIBRIDO)
- ubicacion, experienciaRequerida
- estado (ACTIVA, CERRADA)

### 4. Postulación (Aplication)
Postulaciones de candidatos a ofertas.
- cartaPresentacion
- estado (ENVIADA, EN_REVISION, RECHAZADA, ACEPTADA)

## Relaciones

```
Usuario (EMPRESA) ──1:N──> OfertaEmpleo
Usuario (POSTULANTE) ──1:N──> Postulación
Categoría ──1:N──> OfertaEmpleo
OfertaEmpleo ──1:N──> Postulación
```

