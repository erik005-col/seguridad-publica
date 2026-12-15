# Observatorio Criminológico Urbano — Los Mochis, Sinaloa

Proyecto escolar de **Criminología** enfocado en el análisis territorial, situacional y preventivo de la seguridad pública en **Los Mochis, Municipio de Ahome, Sinaloa**.

## Objetivo académico

Visualizar cómo la incidencia delictiva y los factores de riesgo social no se distribuyen de manera uniforme en la ciudad, contrastando:
- La **percepción general favorable** de Los Mochis a nivel nacional (ENSU - INEGI).
- Los **polígonos urbanos específicos** que concentran reportes al 911 por delitos de alto impacto, robo patrimonial, violencia familiar, narcomenudeo o faltas administrativas.
- La aplicación de marcos teóricos criminológicos (**CPTED**, **Actividades Cotidianas** y **Desorganización Social**).

> **Nota metodológica:** Las colonias y problemáticas referenciadas se basan en mapeos públicos y cobertura periodística local (SSyPC Ahome, 911, Secretaría de las Mujeres). Los puntajes numéricos del índice y perfiles radar son ponderaciones didácticas para fines escolares, no conteos oficiales brutos de carpetas de investigación.

## Tecnologías utilizadas

- **HTML5 + CSS3** (diseño responsivo con soporte para impresión/PDF escolar)
- **JavaScript (ES6+)**
- **Leaflet.js** (mapa interactivo geoespacial con marcadores filtrables)
- **Chart.js** (gráficas de barras, distribución, tendencia horaria y radar criminológico)

## Cómo verlo en tu computadora

Puedes abrir `index.html` directamente en tu navegador o levantarlo con un servidor local rápido:

```bash
# Con Python
python -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.

## Cómo subirlo a Render (Static Site)

Este proyecto está configurado como **Sitio Estático** (incluye `render.yaml`), lo cual es ideal en Render porque **no se suspende por inactividad** en el plan gratuito y carga al instante.

1. Sube este repositorio a GitHub.
2. Inicia sesión en [Render](https://render.com) y haz clic en **New +** → **Static Site**.
3. Conecta tu repositorio `erik005-col/seguridad-publica`.
4. Configura:
   - **Branch:** `main`
   - **Build Command:** *(déjalo vacío)*
   - **Publish Directory:** `.`
5. Haz clic en **Create Static Site**. En menos de un minuto tendrás tu enlace público `.onrender.com`.
