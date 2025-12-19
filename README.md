# COLVION - Landing Page Robot Sprint 14D™

Landing page profesional optimizada para SEO, rendimiento y edición con IA (21.dev, Cursor, Claude).

## 🚀 Stack

- **Framework**: Next.js 14 (App Router)
- **Hosting**: Vercel
- **Estilos**: CSS Modules
- **Tipografía**: Google Fonts (Barlow)

## 📁 Estructura

```
colvion-web/
├── app/
│   ├── layout.tsx      # SEO global + Schema.org
│   ├── page.tsx        # Página principal
│   └── globals.css     # Variables CSS + estilos base
├── components/         # Componentes modulares
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── StorySection.tsx
│   ├── ProblemsSection.tsx
│   ├── DemandSection.tsx
│   ├── RobotflowSection.tsx
│   ├── GuaranteeSection.tsx
│   ├── ExclusivitySection.tsx
│   ├── DeliverablesSection.tsx
│   ├── ProcessSection.tsx
│   ├── SprintSection.tsx
│   ├── RequirementsSection.tsx
│   ├── AuditSection.tsx
│   ├── FinalCTA.tsx
│   ├── PSSection.tsx
│   ├── Footer.tsx
│   └── index.ts        # Barrel export
├── data/
│   └── content.ts      # ⭐ TODO EL COPY EDITABLE
└── public/             # Assets estáticos
```

## ✏️ Editar Contenido

**Todo el copy está en `/data/content.ts`**

Para cambiar cualquier texto:
1. Abre `data/content.ts`
2. Modifica el texto que necesites
3. Guarda y el cambio se refleja automáticamente

### Ejemplo con 21.dev / Claude:

```
Prompt: "Cambia el título del hero para que diga 'Tu camión cuba de 200.000€ no puede seguir haciendo viajes de 80€'"
```

La IA modificará solo `data/content.ts`, sin tocar componentes.

## 🔧 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## 🚀 Deploy en Vercel

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Click en "New Project"
4. Importa el repositorio
5. Click en "Deploy"

**Listo.** Vercel detecta Next.js automáticamente.

## ✅ Checklist SEO Cumplido

- [x] Un solo `<h1>` descriptivo
- [x] Jerarquía correcta: H1 → H2 → H3
- [x] `<title>` único con keywords
- [x] `<meta description>` optimizada
- [x] Open Graph completo
- [x] Twitter Cards
- [x] Schema.org (LocalBusiness + Service)
- [x] `lang="es"` en HTML
- [x] Canonical URL
- [x] Estructura semántica (header/main/section/footer)
- [x] URLs limpias (App Router)

## 📊 Schema.org Incluido

- **LocalBusiness**: Datos de empresa local
- **Service**: Robot Sprint 14D™
- **WebPage**: Página web
- **WebSite**: Sitio web

## 🎨 Brand Tokens

```css
--signal-yellow: #FFD100;   /* Acentos */
--steel-grey: #3D4852;      /* Texto */
--concrete-white: #F5F5F5;  /* Fondos */
--asphalt-black: #1A1A1A;   /* Títulos */
--hazard-orange: #FF6B00;   /* CTAs */
--pipe-blue: #0066B3;       /* RobotFlow™ */
```

## 📝 Próximos Pasos

1. [ ] Añadir favicon y og-image reales
2. [ ] Configurar Google Search Console
3. [ ] Añadir Google Analytics / GTM
4. [ ] Crear página 404 personalizada
5. [ ] Añadir página de privacidad/cookies
6. [ ] Conectar formulario a CRM

## 💡 Tips para 21.dev

**Prompts efectivos:**

```
"Añade una nueva sección de testimonios después de GuaranteeSection"

"Cambia el color del CTA a verde (#22C55E)"

"Modifica el copy de requirementsSection para pedir facturación de 500.000€"

"Añade un contador de zonas disponibles en el hero"
```

---

**COLVION** | Ingeniería de Carga para Maquinaria Pesada
