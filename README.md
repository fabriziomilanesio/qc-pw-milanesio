# TP final de SauceDemo

## Ejecutar y consultar el reporte

Desde la raíz del repositorio, con Node.js LTS:

```sh
npm ci
npx playwright install chromium
npm run test:saucedemo
npm run test:report
```

En GitHub, abrí el Pull Request y entrá al check de **SauceDemo Playwright**.
En la ejecución de Actions, descargá el artefacto **playwright-report**,
descomprimilo y abrí `index.html`. El reporte se publica también si falla una
prueba, siempre que la ejecución genere el HTML.

## Cómo se repiten los casos

El provider lee los escenarios de `data/saucedemo-checkout-scenarios.json`
en el orden del archivo y genera un caso con nombre por cada registro. Cada
caso usa su propia sesión, productos y cliente ficticio. Los importes esperados
son fijos y se comparan con el resumen de SauceDemo.

Los enlaces de X, Facebook y LinkedIn se prueban desde el inventario. Playwright
intercepta el destino esperado, verifica la URL en la pestaña nueva y vuelve al
inventario al cerrarla. La respuesta simulada evita depender de los sitios externos.

## Demo de hasta cinco minutos

1. Mostrar las dos compras en el JSON y el bucle del spec que usa el provider.
2. Abrir un caso de compra en el reporte y recorrer carrito, resumen y confirmación.
3. Mostrar un caso de redes y explicar cómo se verifica y cierra la pestaña.
4. Abrir el check del Pull Request y mostrar el artefacto del reporte.
