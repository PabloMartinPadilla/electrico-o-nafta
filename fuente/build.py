# Arma index.html con el cuerpo y los estilos. Se corre desde esta carpeta.
cuerpo = open('cuerpo.html', encoding='utf-8').read()
estilo = open('estilo.css', encoding='utf-8').read()
open('../index.html', 'w', encoding='utf-8').write(cuerpo.replace('/*CSS*/', estilo))
