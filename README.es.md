# ARA 1485 · Atlas de Sitios de Lanzamiento

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1485 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1485 logo" width="96" align="left">

**Cada costa que lanza cohetes al cielo — y cuánta velocidad gratuita le da la Tierra a cada una.**

Sitios de lanzamiento del mundo con ventajas de latitud: bonificación de rotación, inclinación mínima y nota ecuatorial. Todo se ejecuta en tu máquina: sin cuenta, sin telemetría, sin red externa, sin CDN. Tu JSON nunca sale de la computadora.

<br clear="left">

![Mapa costero de lanzamientos — el punto es longitud × latitud](assets/print.png)

## Qué hace

- Bonificación de rotación por sitio (m/s) desde la latitud: 465·cos(latitud), la velocidad gratuita hacia el este que el planeta entrega a cada cohete.
- La inclinación directa mínima es |latitud| — por eso los sitios ecuatoriales llegan más barato a la órbita geoestacionaria.
- Nota ecuatorial (0–100), clasificación y conteo de sitios casi ecuatoriales (|lat| < 10°).
- **Mapa costero de lanzamientos — el punto es longitud × latitud** — dark premium dashboard, complete interface in English (default), Portuguese and Spanish with a visible EN/PT/ES selector and the preference saved in `localStorage`.

![Gráfico generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demostración determinista)

```console
$ ./bin/ara1485 demo
ARA 1485 Launch Sites Atlas — demo (fixed illustrative set, 2026)
8 sites · best rotational bonus: Alcântara (464.6 m/s) · near-equatorial: 2
  Alcântara                          lat   -2.37  bonus 464.6 m/s  min-incl 2.37°  score 99.91
  Kourou (Guiana Space Centre)       lat    5.16  bonus 463.12 m/s  min-incl 5.16°  score 99.59
  Sriharikota (Satish Dhawan)        lat   13.72  bonus 451.73 m/s  min-incl 13.72°  score 97.15
  Wenchang                           lat   19.61  bonus 438.03 m/s  min-incl 19.61°  score 94.2
  Cape Canaveral                     lat   28.49  bonus 408.69 m/s  min-incl 28.49°  score 87.89
  Tanegashima                        lat    30.4  bonus 401.07 m/s  min-incl 30.4°  score 86.25
  Mahia Peninsula                    lat  -39.26  bonus 360.04 m/s  min-incl 39.26°  score 77.43
  Baikonur                           lat   45.92  bonus 323.48 m/s  min-incl 45.92°  score 69.57
```

Un arreglo de sitios o `{"sites":[...]}`; cada uno necesita `name`, `country`, `lat` (-90..90), `lon` (-180..180); `operator` opcional.

```console
$ ./bin/ara1485 analyze exemplo/sites.json
$ ./bin/ara1485 analyze exemplo/sites.json --json
```

## Cómo ejecutarlo

```console
$ make check
$ ./bin/ara1485 serve   # http://127.0.0.1:14850
```

Cero dependencias (solo biblioteca estándar de TypeScript). El servidor escucha únicamente en `127.0.0.1:14850`.

## API (solo local)

`GET /api/health` → `{"ok":true,"agente":"ara1485","porta":14850}` · `GET /api/demo` → JSON del análisis de demostración · `POST /api/analyze` con tu JSON → JSON del análisis · `GET /` → página trilingüe (inglés por defecto, selector EN/PT/ES, preferencia guardada).

## Pruebas

`make check` ejecuta la suite completa (núcleo, servidor y comprobaciones trilingües: diccionarios EN/PT/ES con claves idénticas, selector de idioma con preferencia guardada y los tres README enlazados), regenera `assets/grafico.svg` y lo compara byte a byte, y ejecuta la demostración y el archivo de ejemplo.

## Privacidad

Todo se ejecuta en tu máquina: sin cuenta, sin telemetría, sin red externa, sin CDN. Tu JSON nunca sale de la computadora.

## Límites honestos

La demostración incluida es un conjunto pequeño, fijo e ilustrativo (año de referencia 2026), no un registro completo ni oficial; las fechas y banderas están simplificadas para aprender y comparar. Verifica los detalles operativos o históricos con las agencias y fuentes primarias.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
