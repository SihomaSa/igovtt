# iGovTT – e-Gov Portal

Portal de gobierno electrónico responsivo basado en el prototipo iGovTT.

---

## ✅ Requisitos previos

Antes de instalar, asegúrate de tener:

- **Node.js** v16 o superior → https://nodejs.org
- **npm** (viene incluido con Node.js)

Verifica con:
```bash
node -v
npm -v
```

---

## 🚀 Instalación paso a paso

### 1. Descomprime el proyecto

Descomprime el archivo `igovtt.zip` en la carpeta de tu preferencia:

```bash
unzip igovtt.zip
cd igovtt
```

### 2. Instala las dependencias

```bash
npm install
```

Este comando descarga todos los paquetes necesarios (React, React Router, etc.).
Puede tardar 1–2 minutos la primera vez.

### 3. Inicia el servidor de desarrollo

```bash
npm start
```

La aplicación se abrirá automáticamente en tu navegador en:
👉 **http://localhost:3000**

---

## 📦 Generar versión para producción

Para crear una versión optimizada lista para subir a un servidor:

```bash
npm run build
```

Esto genera la carpeta `/build` con todos los archivos estáticos.

---

## 🗂 Estructura del proyecto

```
igovtt/
├── public/
│   └── index.html              # HTML base
├── src/
│   ├── index.js                # Punto de entrada
│   ├── index.css               # Estilos globales (tokens, componentes)
│   ├── App.js                  # Rutas principales
│   ├── components/
│   │   └── Layout.jsx          # Topbar, Footer, Breadcrumb reutilizables
│   └── pages/
│       ├── Home.jsx            # Página de inicio
│       ├── Login.jsx           # Login con BIR + contraseña
│       ├── ServiceDetail.jsx   # Detalle del servicio (RSP)
│       ├── Consent.jsx         # Pantalla de consentimiento
│       ├── TaskList.jsx        # Lista de tareas de la solicitud
│       ├── BirNumber.jsx       # Formulario BIR
│       ├── LandlordAgent.jsx   # Selección Landlord/Agent
│       ├── PersonalHistory.jsx # Datos personales
│       ├── PropertyCategory.jsx# Datos de la propiedad
│       ├── UploadDocuments.jsx # Carga de documentos
│       ├── Processing.jsx      # Pantalla de espera
│       ├── PaymentSummary.jsx  # Resumen del pago
│       ├── CardPayment.jsx     # Formulario de tarjeta
│       ├── Submitted.jsx       # Solicitud enviada exitosamente
│       ├── Feedback.jsx        # Formulario de feedback
│       └── ThankYou.jsx        # Confirmación de feedback
└── package.json
```

---

## 🔄 Flujo completo de la aplicación

```
Home → Login → Servicio (RSP) → Consentimiento → Lista de tareas
  → BIR Number → Landlord/Agent → Historia Personal → Categoría Propiedad
  → Subir Documentos → Procesando → Resumen Pago → Pago Tarjeta
  → Solicitud Enviada → Feedback → Gracias
```

---

## 🌐 Responsivo

La app está optimizada para:
- 📱 Móvil (320px – 639px)
- 📱 Tablet (640px – 767px)
- 🖥 Desktop (768px+)

---

## 🛠 Tecnologías usadas

| Paquete | Versión | Uso |
|---------|---------|-----|
| React | 18.2 | UI framework |
| React Router DOM | 6.x | Navegación entre páginas |
| React Scripts | 5.x | Build & dev server |
| Google Fonts (DM Sans / DM Serif Display) | — | Tipografía |

---

## ❓ Problemas comunes

**Error: `npm command not found`**
→ Instala Node.js desde https://nodejs.org

**Puerto 3000 ocupado**
→ React te preguntará si quieres usar otro puerto. Presiona `Y`.

**Módulos no encontrados**
→ Ejecuta `npm install` nuevamente dentro de la carpeta del proyecto.
