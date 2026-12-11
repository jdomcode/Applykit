# ApplyKit — release de calidad editorial y preparación de AdSense

## Alcance y decisiones
- Se conservan las 292 calculadoras, los 8 generadores de documentos y las 614 URLs anteriores del sitemap. Se agregan 92 rutas EN/ES: 40 guías por idioma, un índice por idioma y cinco páginas de confianza por idioma. Sitemap esperado: 706 URLs.
- Cada calculadora incorpora una nota específica, un enlace a una guía pertinente y dos escenarios de sensibilidad verificables. Los escenarios cambian una sola entrada válida; no son predicciones. Se conservan fórmulas y campos existentes.
- Se integran los ocho generadores con contenido editorial y guías. Las referencias oficiales son contextuales; no se importan tasas, obligaciones ni normativa local automáticamente.
- Se conserva el diseño, el dominio, `ads.txt` y la arquitectura. No hay nuevos paquetes npm ni servicios externos de ejecución.
- Las listas de páginas autorizadas para publicidad permanecen vacías. No se carga AdSense de forma global ni junto al resultado del generador. El modo de publicidad exige explícitamente la aprobación del sitio y la preparación del consentimiento. Esto no sustituye una CMP certificada ni una revisión humana.

## Aplicación y publicación
Aplicar el parche sobre `main` (la versión de 300 herramientas), en una rama nueva; si hay un conflicto, resolver solo la compatibilidad necesaria. Ejecutar `npm ci` y `npm run check`. Usar el hosting y dominio existentes. No modificar DNS. Conservar una referencia para rollback. Mantener `NEXT_PUBLIC_ADSENSE_ENABLED=false`, `NEXT_PUBLIC_ADSENSE_SITE_APPROVED=false`, `NEXT_PUBLIC_ADSENSE_CONSENT_READY=false`, `NEXT_PUBLIC_ENABLE_ADS=false` y `NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS=false`. Verificar una vista previa real y el sitemap antes de integrar y desplegar.

## Antes de pedir una revisión de Google
1. Verificar el sitio público, el estado de propiedad en AdSense, el sitemap y Search Console. Revisar incidencias de indexación; no es necesario esperar una cifra concreta de visitas ni que todas las páginas estén indexadas.
2. Leer y validar editorialmente páginas de todas las categorías, priorizando salario, impuestos, jubilación y prestaciones. Las pruebas de fórmulas no equivalen a una revisión editorial profesional. Revisar y registrar las páginas que se pretendan monetizar; no declarar una revisión inexistente.
3. En AdSense, comprobar el método de verificación elegido (ads.txt, etiqueta o código según la interfaz), y solicitar una nueva revisión solo cuando el sitio real esté listo. Una revisión no garantiza aprobación. Google no publica un mínimo de palabras o páginas que asegure la aprobación.
4. Después de la aprobación, configurar y comprobar la CMP certificada de Google cuando corresponda. Revisar las políticas de privacidad y los anuncios en dispositivos móviles. Activar únicamente las páginas revisadas mediante las listas de autorización en `lib/site/adsense.ts` y `calculators/editorial/ad-policy.mjs`, con los tres controles explícitos en verdadero y los identificadores de anuncio correctos. Mantener Auto Ads desactivado inicialmente. Validar los anuncios y su separación de los controles en una prueba de publicación específica. La prueba automatizada de la lista vacía y la ausencia de anuncios se debe actualizar deliberadamente al activar la monetización.

## Referencias de Google
- https://support.google.com/adsense/answer/12176698
- https://support.google.com/adsense/answer/7299563
- https://support.google.com/publisherpolicies/answer/11112688
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies
- https://support.google.com/adsense/answer/13554116

## Limitaciones de QA
El build y la verificación de calculadoras y contenido se ejecutan aquí contra una maqueta de las 28 rutas anteriores de Next.js. Los tests del catálogo y Chromium son reales para las páginas estáticas de calculadoras y guías, pero no sustituyen la compilación final Next.js ni una prueba HTTP de producción. La instalación de dependencias en este entorno falló por falta de caché/conexión; la integración final deberá hacerla Codex una sola vez. No se han enviado cambios remotos ni solicitado revisión de AdSense.
