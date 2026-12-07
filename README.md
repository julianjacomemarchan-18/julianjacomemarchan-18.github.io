# Links de WhatsApp con conteo de clics

Links propios que reemplazan a los walink.co del mensaje automático. Cada visita con JavaScript suma 1 clic
(total y por día, fecha de Ecuador) y luego abre WhatsApp con un mensaje precargado que identifica la zona.

| Zona | Link nuevo | WhatsApp | Código en el chat | Link anterior |
|---|---|---|---|---|
| Guayas y Austro | https://julianjacomemarchan-18.github.io/gya/ | +593 98 183 1536 | `[GYA]` | https://walink.co/xajmp0 |
| Sierra | https://julianjacomemarchan-18.github.io/sierra/ | +593 99 392 4383 | `[SIE]` | https://walink.co/r9kgpa |

Mensaje precargado: `Hola, quisiera más información. [GYA]` / `[SIE]`.

## Probar sin sumar clics reales
Agregar `?test=1` al link: https://julianjacomemarchan-18.github.io/gya/?test=1
Las pruebas se guardan en contadores aparte (`test-...`).

## Dónde están los conteos
Servicio gratuito sin registro: Abacus (https://abacus.jasoncameron.dev), namespace `ubp-wa-links-jm18`.

| Contador | URL de lectura |
|---|---|
| Guayas y Austro, total | https://abacus.jasoncameron.dev/get/ubp-wa-links-jm18/gya-total |
| Guayas y Austro, un día | https://abacus.jasoncameron.dev/get/ubp-wa-links-jm18/gya-AAAA-MM-DD |
| Sierra, total | https://abacus.jasoncameron.dev/get/ubp-wa-links-jm18/sierra-total |
| Sierra, un día | https://abacus.jasoncameron.dev/get/ubp-wa-links-jm18/sierra-AAAA-MM-DD |
| Pruebas | mismas claves con prefijo `test-` (ej. `test-gya-total`) |

Un contador que nunca se usó responde 404 "Key not found" (equivale a 0).

## Limitaciones
- Cualquiera que conozca la clave puede sumar clics llamando a la URL `/hit/...`. No hay desglose por país ni dispositivo.
- Solo cuenta visitas que ejecutan JavaScript (los robots de vista previa de links no cuentan; algunos bots con navegador sí podrían).
- Abacus borra un contador si pasa 6 meses sin usarse; consultarlo o sumarle lo renueva.
- No recupera los clics anteriores de walink.co.
