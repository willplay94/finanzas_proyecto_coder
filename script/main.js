// Arrays para almacenar los datos financieros
const ingresos = []
const gastos = []

// Función principal para recopilar ingresos del usuario
function recopilarDatosIngresos(){
    let estadoIngresoDatos = true
    // Bucle para permitir múltiples entradas de datos
    while (estadoIngresoDatos == true){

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
            
            if (seguirConMasDatos == true){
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

// Ejecutar la función principal
recopilarDatosIngresos()