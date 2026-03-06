function menu (){
    const menu =document.querySelector(".option")
    const contMenu = document.querySelector(".container_options")

    menu.addEventListener("click", ()=>{
        contMenu.classList.toggle("aparecer_menu")
    })
}
function optionMenu (){
    const bienvenida = document.querySelector(".bienvenida")

    const btnPromedio = document.getElementById("promedio");
    const containerAverage = document.getElementById("average");

    const containerCalculadora = document.getElementById("calculator");
    const btnCalculadora = document.getElementById("calculadora");

    const containerValidar = document.querySelector(".validate_pasword")
    const btnValidar = document.getElementById("validar")



    function desaparecerBienvenida(){
        bienvenida.classList.add("desaparecer")

    }
    btnPromedio.addEventListener("click", ()=>{
        containerAverage.classList.add("aparecer");
        containerCalculadora.classList.remove("aparecer");
        containerValidar.classList.remove("aparicion")
        desaparecerBienvenida();
    })
    btnCalculadora.addEventListener("click", ()=>{
        containerCalculadora.classList.add("aparecer");
        containerAverage.classList.remove("aparecer");
        containerValidar.classList.remove("aparicion")
        desaparecerBienvenida();
    })
    btnValidar.addEventListener("click", ()=>{
        desaparecerBienvenida();
        containerValidar.classList.add("aparicion")
        containerCalculadora.classList.remove("aparecer");
        containerAverage.classList.remove("aparecer");
    })
}

/**------seccion de promedio de notas/ */
function promedioNotas (){
    const mate1 = document.getElementById("1ertrimat")
    const mate2 = document.getElementById("2dotrimat")
    const mate3 = document.getElementById("3ertrimat")

    const fisica1 = document.getElementById("1ertrifis")
    const fisica2 = document.getElementById("2dotrifis")
    const fisica3 = document.getElementById("3ertrifis")

    const pro1 = document.getElementById("1ertripro")
    const pro2 = document.getElementById("2dotripro")
    const pro3 = document.getElementById("3ertripro")

    const ingles1 = document.getElementById("1ertriin")
    const ingles2 = document.getElementById("2dotriin")
    const ingles3 = document.getElementById("3ertriin")

    const resultMat = document.getElementById("result_mat")
    const resultFis = document.getElementById("result_fisi")
    const resultPro = document.getElementById("result_pro")
    const resultIn = document.getElementById("result_in")

    const calculador = document.getElementById("calculador")


    function promedioMatematicas(){
        let valorMat1 = Number(mate1.value);
        let valorMat2 = Number(mate2.value);
        let valorMat3 = Number(mate3.value);

        let resultado1 = valorMat1 + valorMat2 + valorMat3;
        let resultado2 = resultado1 /3
        let promedioMat = Number(resultado2.toFixed(2))

        resultMat.textContent = promedioMat
    }
    function promedioFisica(){
        let valorFisica1 = Number(fisica1.value);
        let valorFisica2 = Number(fisica2.value);
        let valorFisica3 = Number(fisica3.value);

        let resultado1 = valorFisica1 + valorFisica2 + valorFisica3;
        let resultado2 = resultado1 / 3
        let promedioFisica = Number(resultado2.toFixed(2))

        resultFis.textContent = promedioFisica;
    }
    function promedioProgramacion(){
        let valorProgramacion1 = Number(pro1.value)
        let valorProgramacion2 = Number(pro2.value)
        let valorProgramacion3 = Number(pro3.value)

        let resultado1 = valorProgramacion1 + valorProgramacion2 + valorProgramacion3;
        let resultado2 = resultado1 / 3;
        let promedioProgramacion = Number(resultado2.toFixed(2))

        resultPro.textContent = promedioProgramacion
    }
    function promedioIngles(){
        let valorIngles1 = Number(ingles1.value)
        let valorIngles2 = Number(ingles2.value)
        let valorIngles3 = Number(ingles3.value)

        let resultado1 = valorIngles1 + valorIngles2 + valorIngles3;
        let resultado2 = resultado1 / 3;
        let promedioIngles = Number(resultado2.toFixed(2))

        resultIn.textContent = promedioIngles
    }
    promedioMatematicas()
    promedioFisica()
    promedioProgramacion()
    promedioIngles()

    calculador.addEventListener("click", ()=>{
        promedioMatematicas();
        promedioFisica();
        promedioProgramacion();
        promedioIngles();
    })
}

/*-----seccion de calculadora---*/

function calculadora (){
    const pantalla = document.querySelector(".pantalla")

    const numeros = document.querySelectorAll(".numeros")

    const suma = document.getElementById("suma")
    const resta = document.getElementById("resta")
    const multiplicacion = document.getElementById("multiplicacion")
    const division = document.getElementById("division")

    const igual = document.getElementById("igual")
    const borrar = document.getElementById("delete")

    function agregar(valor) {
        if (pantalla.value.length < 9) {
            pantalla.value += valor
        }
    }

    numeros.forEach(boton => {
        boton.addEventListener("click", () => {
            const valor = boton.textContent

            if (valor !== "=" && valor !== "X") {
                agregar(valor)
            }
        })
    })

    suma.addEventListener("click", () => agregar("+"))
    resta.addEventListener("click", () => agregar("-"))
    multiplicacion.addEventListener("click", () => agregar("*"))
    division.addEventListener("click", () => agregar("/"))

    borrar.addEventListener("click", () => {
        pantalla.value = ""
    })

    igual.addEventListener("click", () => {
        try {
            pantalla.value = eval(pantalla.value)
        } catch {
            pantalla.value = "Error"
        }
    })
}
/*----seccion de validar contraseña*/
function validarContraseña() {

    const containerValidar = document.querySelector(".input")
    const btnValidar = document.querySelector(".validate")
    const msgValidado = document.querySelector(".msg_valido")
    const msgInvalidado = document.querySelector(".msg_invalido")

    let requisitosContraseña = "123456789$%&#.,"

    btnValidar.addEventListener("click", ()=>{

        let valorContraseña = containerValidar.value;
        let contador = 0

        for (let i = 0; i < valorContraseña.length; i++){

            if (requisitosContraseña.includes(valorContraseña[i])){
                contador++
            }

        }

        if (contador < 2){
            msgInvalidado.classList.add("aparecer")
            msgValidado.classList.remove("aparecer")
        } 
        else {
            msgValidado.classList.add("aparecer")
            msgInvalidado.classList.remove("aparecer")
        }

    })
}
validarContraseña();
menu();
optionMenu();
promedioNotas();
calculadora();