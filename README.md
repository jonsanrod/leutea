# Leutea

App web para preparar salidas a nado en aguas abiertas.

**[Abrir la app](https://jonsanrod.github.io/leutea/)** · Funciona en el navegador y se puede instalar en el móvil.

## ¿Qué es y para quién es?

Leutea está pensada para quienes nadan en aguas abiertas, sea cual sea la distancia. En especial:

- Para quienes a veces no pueden nadar acompañados.
- Para quienes quieren empezar poco a poco con las aguas frías.

Nace de la pregunta que nos hacemos todos antes de una salida: **¿qué tiempo va a hacer y dónde nos conviene nadar?** Por ahora cubre 16 zonas de Galicia, casi todas en las Rías Baixas.

## ¿Qué se puede hacer hoy?

- **Ver la previsión para la hora del baño:** viento, olas, marea, lluvia y temperatura del agua.
- **Recibir una recomendación de zona** según el viento y lo resguardada que esté cada playa. Lo que dicen los nadadores de la zona manda sobre el cálculo.
- **Preparar la salida,** en solitario o en grupo, con apoyo en kayak o en tierra, y compartir la ficha con todos.
- **Comprobar que han llegado todos:** quien vigila desde tierra marca a cada nadador cuando entra y cuando sale del agua. Si llega la hora prevista y falta alguno, la app avisa y dice quién es.
- **Acompañar en kayak,** con los avituallamientos programados.
- **Repasar el entreno** con el archivo del reloj.

## El dispositivo

Además de la app, estoy desarrollando un dispositivo que se acopla a la boya de seguridad. La idea es que informe al nadador y a quien le acompaña del entreno previsto y de en qué punto está, y que pueda dar un aviso si hay una incidencia en el agua.

![Nadadora con el dispositivo amarrado detrás de la boya](A_nadas_solo.jpg)

_Imagen simulada de cómo será._

**Es un prototipo en desarrollo.** Todavía no se ha probado en condiciones reales y su código no está en este repositorio.

## Antes de usarla

Leutea es una ayuda para decidir, no un sistema de salvamento. La previsión puede fallar: mira siempre el mar antes de entrar, nada acompañado siempre que puedas y lleva boya. En una emergencia, llama al **112** o a Salvamento Marítimo, **900 202 202**.

## ¿Cómo funciona?

| Parte | Dónde se ejecuta | Qué hace |
|---|---|---|
| `index.html` | En el navegador | Toda la app: HTML, CSS y JavaScript |
| `nube.js` | En el navegador | El registro de usuarios, con Firebase |
| `sw.js` y `manifest.webmanifest` | En el navegador | Permiten instalar la app y abrirla sin cobertura |
| `meteo.py` | En GitHub Actions | Recoge las medidas de las estaciones |
| `agua.py` | En GitHub Actions | Recoge la temperatura prevista del agua |
| `prevision.py` | En GitHub Actions | Recoge la previsión de viento, olas, cielo y mareas |

Los programas de Python crean `meteo.json`, `agua.json` y `prevision.json`, y la app lee esos archivos. Todo ello lo ejecuta y lo publica [`publicar.yml`](.github/workflows/publicar.yml).

## ¿Cómo se construye?

No hay nada que compilar. Para los programas hace falta **Python 3.9 o posterior**, sin instalar ninguna biblioteca.

`agua.py` y `prevision.py` necesitan una clave gratuita de la API MeteoSIX de MeteoGalicia, en la variable de entorno `METEOSIX_KEY`. `meteo.py` no necesita clave.

## ¿Cómo se ejecuta?

Lo más sencillo es abrir [la app publicada](https://jonsanrod.github.io/leutea/). Para probarla en tu ordenador, descarga el repositorio y, dentro de su carpeta:

```
python meteo.py
python agua.py
python prevision.py
python -m http.server 8000
```

Después abre <http://localhost:8000>. Si abres `index.html` directamente, sin el último paso, no se cargarán los datos del tiempo.

## Datos

El tiempo, la previsión y las mareas son de [MeteoGalicia](https://www.meteogalicia.gal/). Las rutas las han aportado nadadores de cada zona. ¿Nadas en una que falta? Usa el botón «¿Colaboras con el proyecto?» de la app.

## Autor y licencia

Creada por Jon Santarén, con ayuda de una IA (Claude) en la programación.

Todavía no he elegido licencia. Mientras tanto, puedes consultar el código, pero no reutilizarlo sin permiso.
