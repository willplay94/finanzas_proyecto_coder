// Arrays para almacenar los datos financieros
const ingresos = []
const gastos = []
let eleccionUsuario = 0
let estadoActual = false
let acumuladorIngresos = 0
let acumuladorGastos = 0
let resultadoIngresosVsGastos = 0

// Función principal para recopilar ingresos del usuario
function recopilarDatosIngresos() {
    let estadoIngresoDatos = true
    // Bucle para permitir múltiples entradas de datos
    while (estadoIngresoDatos == true) {

        // Solicitar monto al usuario y convertir a número
        let respuestaUsuario = parseInt(prompt('💰 ¿Cúal es el monto a ingresar?'))

        // Validar si el input es un número válido
        if (isNaN(respuestaUsuario)) {
            alert('❌ Pusiste un dato no valido vuelve a intentar')
            estadoIngresoDatos = true
        } else {

            alert('💵 Este es el dato ingresado ' + respuestaUsuario.toLocaleString('es-co') + '$')
            console.log(respuestaUsuario.toLocaleString('es-co'))
            // Pedir confirmación antes de guardar el dato
            let confirmacion = confirm('❓ ¿Confirmas la adición de este dato? ' + respuestaUsuario.toLocaleString('es-co') + '$')

            // Guardar el dato si el usuario confirma
            if (confirmacion == true) {
                ingresos.push(respuestaUsuario)
                alert('✅ Se agrego a ingresos este monto ' + respuestaUsuario.toLocaleString('es-co') + '$')
            } else {
                alert('❌ No se agrego el dato')
            }

            // Preguntar si desea continuar agregando datos
            let seguirConMasDatos = confirm('➕ ¿Quieres agregar otro dato?')

            if (seguirConMasDatos == true) {
                alert('🔄 Seguimos con otro dato entonces')
            } else {
                alert('🏁 Finalizamos')
                estadoIngresoDatos = false
            }

        }

    }

    // Mostrar resumen de todos los ingresos agregados
    alert('📊 Estos son los datos que agregaste a ingresos')
    for (const ingreso of ingresos) {
        alert('💰 Ingreso: ' + ingreso.toLocaleString('es-co') + '$')
    }
    // Log en consola para debugging
    for (const ingreso of ingresos) {
        console.log('Ingreso: ' + ingreso.toLocaleString('es-co') + '$')
    }

}

// Función principal para recopilar gastos del usuario
function recopilarDatosGastos() {
    let estadoGastosDatos = true
    // Bucle para permitir múltiples entradas de datos
    while (estadoGastosDatos == true) {

        // Solicitar monto al usuario y convertir a número
        let respuestaUsuario = parseInt(prompt('💸 ¿Cuál es el monto del gasto a registrar?'))

        // Validar si el input es un número válido
        if (isNaN(respuestaUsuario)) {
            alert('❌ Pusiste un dato no valido vuelve a intentar')
            estadoGastosDatos = true
        } else {

            alert('💵 Este es el dato ingresado ' + respuestaUsuario.toLocaleString('es-co') + '$')
            console.log(respuestaUsuario.toLocaleString('es-co'))
            // Pedir confirmación antes de guardar el dato
            let confirmacion = confirm('❓ ¿Confirmas la adición de este dato? ' + respuestaUsuario.toLocaleString('es-co') + '$')

            // Guardar el dato si el usuario confirma
            if (confirmacion == true) {
                gastos.push(respuestaUsuario)
                alert('✅ Se agregó a gastos este monto ' + respuestaUsuario.toLocaleString('es-co') + '$')
            } else {
                alert('❌ No se agrego el dato')
            }

            // Preguntar si desea continuar agregando datos
            let seguirConMasDatos = confirm('➕ ¿Quieres agregar otro dato?')

            if (seguirConMasDatos == true) {
                alert('🔄 Seguimos con otro dato entonces')
            } else {
                alert('🏁 Finalizamos')
                estadoGastosDatos = false
            }

        }

    }

    // Mostrar resumen de todos los gastos agregados
    alert('📊 Estos son los datos que agregaste a gastos')
    for (const gasto of gastos) {
        alert('💸 Gasto: ' + gasto.toLocaleString('es-co') + '$')
    }
    // Log en consola para debugging
    for (const gasto of gastos) {
        console.log('Gasto: ' + gasto.toLocaleString('es-co') + '$')
    }

}

// Función para generar una suma total de tus ingresos 
function totalDeIngresos(ingresos) {
    let acumulador = 0
    for (const ingreso of ingresos) {
        acumulador = acumulador + ingreso
        console.log('acumulado: ' + acumulador)
    }

    return acumulador
}

// Función para generar una suma total de tus gastos 
function totalDeGastos(gastos) {
    let acumulador = 0
    for (const gasto of gastos) {
        acumulador = acumulador + gasto
        console.log('acumulado: ' + acumulador)
    }

    return acumulador
}

// Función para obtener la diferencia entre ingresos vs gastos
function diferenciaGastosVsIngresos(acumuladorIngresos, acumuladorGastos) {
    let resultado = acumuladorIngresos - acumuladorGastos

    return resultado
}

// Ejecutar la función principal

estadoActual = true
while(estadoActual == true) {
    eleccionUsuario = prompt('¿Qué deseas hacer?\n 💰 A. Agregar datos de ingresos\n 💸 B. Agregar datos de gastos\n 📈 C. Total de ingresos\n 📉 D. Total de gastos\n ⚖️ E. Calcular la diferencia entre ingresos y gastos\n 📊 F. Mostrar ingresos y gastos\n 🚪 G. Salir'
    )

    eleccionUsuario = eleccionUsuario.toLowerCase()
    console.log(eleccionUsuario)

    switch(eleccionUsuario) {
        case "a":
            recopilarDatosIngresos()
            break
        case "b":
            recopilarDatosGastos()
            break
        case "c":
            acumuladorIngresos = totalDeIngresos(ingresos)
            alert('💰 La suma total de tus ingresos da este resultado: ' + acumuladorIngresos.toLocaleString('es-co') + '$')
            break
        case "d":
            acumuladorGastos = totalDeGastos(gastos)
            alert('💸 La suma total de tus gastos da este resultado: ' + acumuladorGastos.toLocaleString('es-co') + '$')
            break
        case "e":
            acumuladorIngresos = totalDeIngresos(ingresos)
            acumuladorGastos = totalDeGastos(gastos)
            resultadoIngresosVsGastos = diferenciaGastosVsIngresos(acumuladorIngresos, acumuladorGastos)

            console.log('Resultado de la diferencia: ' + resultadoIngresosVsGastos)
            alert('⚖️ Este es el resultado de la diferencia entre tus ingresos y tus gastos: ' + resultadoIngresosVsGastos.toLocaleString('es-co') + '$')
            break
        case "f":
            alert('Vamos a mostrar los datos registrados')
            alert('Ingresos: ' + ingresos.join(' - ') + '\n Gastos: ' + gastos.join(' - '))
            console.log('Ingresos: ' + ingresos.join(' - ') + '\n Gastos: ' + gastos.join(' - '))
            break
        case "g":
            alert('👋 ¡Gracias por usar la aplicación! Terminamos el proceso')
            estadoActual = false
            break
    }
}