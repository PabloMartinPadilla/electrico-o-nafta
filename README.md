# ¿Eléctrico o nafta?

Calculadora para Uruguay que compara comprar un auto eléctrico o uno a nafta: cuánto gastás por mes con cada uno, en cuánto tiempo se paga la diferencia y cuánto te queda al venderlo.

## Abrirla

Son archivos estáticos, sin nada que instalar. Desde esta carpeta:

```
python3 -m http.server 8000
```

y entrar a http://localhost:8000. Necesita internet para cargar three.js y la tipografía. Abriendo `index.html` con doble clic no carga la portada en 3D, porque el navegador bloquea los módulos.

## Qué hay en cada archivo

| Archivo | Qué hace |
|---|---|
| `index.html` | La página, con los estilos adentro. Se genera, no se edita a mano |
| `datos.js` | Autos, precios, tarifas y fuentes. Se genera |
| `motor.js` | Las cuentas |
| `app.js` | Los controles y los textos |
| `vidrio.js` | La portada de vidrio en 3D |
| `fuente/` | De donde salen `index.html` y `datos.js`, con la investigación |

Para cambiar el texto o los estilos, editar `fuente/cuerpo.html` o `fuente/estilo.css` y correr `python3 build.py` desde `fuente/`. Para cambiar precios, editar los archivos de `fuente/investigacion/` y correr `python3 gen.py`.

## Sobre los datos

Precios y tarifas de diciembre de 2026. Cada valor figura en la página con su fecha, su fuente y si es oficial, de mercado o estimado. El valor de reventa es una estimación, sobre todo en los eléctricos. No es una cotización.
