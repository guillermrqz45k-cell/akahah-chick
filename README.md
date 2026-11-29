# AKАHAH.CHICK

Plantilla frontend estática en español con tema oscuro y acentos rojos.

## Ejecutar
1. Descomprime el ZIP.
2. Abre `public/index.html` en un navegador, o sirve la carpeta con un servidor estático.
3. Acceso de demostración: **admin** / **demo1234**.

## Secciones
- Login de demostración
- Dashboard
- Historial ficticio
- Seguridad (estado informativo)
- Configuración local

## Importante
Esta entrega es una maqueta frontend, no un sistema de producción. El login usa una credencial fija en JavaScript y solo sirve para previsualizar la interfaz. No protege datos reales. No incluye un checker de tarjetas/cuentas, evasión de CAPTCHA ni procesamiento de pagos. El apartado de pagos es únicamente informativo.

Para producción: implementar autenticación y autorización en servidor, almacenar secretos solo en variables de entorno del backend, usar HTTPS, protección CSRF, validación del lado servidor, registros sin datos sensibles y un proveedor de pagos oficial con tokenización/checkout alojado. Nunca publiques claves API en GitHub.
