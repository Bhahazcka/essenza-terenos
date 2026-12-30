# Project Rules & Architecture — Clínica Essenza (Terenos, MS - Brasil)

## 1. Identidad del Proyecto
- **Cliente:** Clínica Essenza – Emagrecimento e Longevidade
- **Ubicación:** Rua Dom Aquino, 215, Centro, Terenos – MS, Brasil (CEP: 79190-003)
- **CNPJ:** 32.021.518/0001-06
- **Idioma público:** Portugués de Brasil (`pt-BR`)
- **Desarrollador:** TechRep SRL
- **Footer obligatorio:** `Copyright 2027. By TechRep SRL. All rights reserved.`

## 2. Reglas de Diseño y Estética
- **Estilo:** Editorial médico serio, minimalista, limpio y sobrio (evitar estética genérica de IA, neones o gradientes saturados).
- **Paleta cromática:**
  - Fondo canela cálido: `#EFE8DE` y `#F7F4ED` con textura sutil de papel médico fino.
  - Tipografía principal: `#1C1B19` (fiel al negro editorial del logotipo `ESSENZA`).
  - Acento institucional: `#A68B61` y `#876E48` (bronce/canela de la cruz del logotipo).
- **Tipografía:** `Cormorant Garamond` para títulos editoriales y `Plus Jakarta Sans` para lectura clínica y UI.
- **Audio UI:** Motor nativo Web Audio API (`EssenzaAudioEngine` en `app.js`) con sonidos táctiles discretos en botones y acordeones, más interruptor de silencio en el header.
- **Responsividad:** 100% adaptado a dispositivos móviles (Android e iOS), tablets y escritorio.

## 3. Reglas de Contenido y Cumplimiento Normativo (CFM y LGPD)
- **Prioridad:** Médicos fundadores (**Dra. Nicole Rocha Mendizabal – CRM-MS 10074** y **Dr. José André Vitor da Silva – CRM-MS 12258**) y servicios propios de Clínica Essenza.
- **Profesionales asociados activos:** Isabella Gregório (Enfermería), Analice Brunhari Batista (Psicología – CRP 14/10890) y Sabrina Alves (Estética).
- **Exclusiones temporales (según briefing):** No incluir nutrición, fisioterapia, pediatría ni servicios del Dr. Hiago / Dr. Iago sin confirmación previa.
- **Prohibición de precios:** No publicar valores ni tarifas de consultas o procedimientos en esta etapa.
- **Cumplimiento legal:** Incluir identificación técnica médica (CFM) y modal de Política de Privacidade conforme a la LGPD (Lei nº 13.709/2018).

## 4. Estructura de Archivos (Listo para GitHub y Vercel)
- `index.html` — Estructura semántica ligera en portugués de Brasil.
- `styles.css` — Estilos editoriales, paleta canela, textura y reglas responsive.
- `data.js` — Base de datos estructurada de médicos, especialidades y equipo.
- `app.js` — Renderizado dinámico, Web Audio API, acordeones, menú móvil y modal LGPD.
- `project_rules.md` — Documentación de contexto y reglas del proyecto.
- `logo.png` — Logotipo oficial en la raíz (con `mix-blend-mode: multiply` y respaldo SVG automático).
- `assets/` — Carpeta para fotografías limpias (`dra-nicole.jpg`, `dr-andre.jpg`, `enf-isabella.jpg`, `psi-analice.jpg`, `est-sabrina.jpg`).
