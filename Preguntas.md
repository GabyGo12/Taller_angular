# ANALISIS

## 1. Asincronimo:  ¿Por qué usamos un Observable y un .subscribe() en lugar  de simplemente asignar el resultado de la función http.get() a nuestra  variable? 

Use "Observable" y ".subscribe()" porque los datos de internet no llegan de inmediato. La solicitud tarda un tiempo en responder, entonces Angular sigue funcionando mientras espera. Cuando la información llega, ".subscribe()" recibe los datos y actualiza la tabla. Si no usamos esto, no tendríamos las series correctamente cargadas.

## 2. Modularización: ¿Qué sucede si olvidamos declarar nuestro SerieListComponent en el arreglo de declarations del módulo, pero  intentamos usar su selector en el app.component.html?

Si no declaramos "SerieListComponent"  en "declarations", Angular no reconoce ese componente dentro del módulo. Entonces, al usar su selector en el HTML, aparece un error y no se muestra en pantalla. Por eso es necesario registrar cada componente en su módulo.