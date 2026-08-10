/*======================================
        ZYMERAL
        SISTEMA DE CASILLEROS
======================================*/


// ===============================
// VARIABLES PRINCIPALES
// ===============================


const mapa = document.querySelector(".mapa-lockers");

const informacion = document.getElementById("informacionLocker");

const confirmar = document.getElementById("confirmar");

const comprarLocker = document.getElementById("comprarLocker");



let lockerSeleccionado = null;

let areaActual = "musica";

let paginaActual = 1;

const lockersPorPagina = 60;



// ===============================
// CREAR CASILLEROS
// ===============================


let lockers = {


    musica: [],

    tecnicas: []


};




// Crear música 01 - 500

for(let i = 1; i <= 500; i++){


    lockers.musica.push({

        numero:i.toString().padStart(3,"0"),

        estado:"disponible",

        tamano:"Mediano",

        precio:"₡20 000"

    });


}




// Crear técnicas 501 - 1000


for(let i = 501; i <= 1000; i++){


    lockers.tecnicas.push({

        numero:i,

        estado:"disponible",

        tamano:"Mediano",

        precio:"₡20 000"

    });


}






// ===============================
// CARGAR DATOS GUARDADOS
// ===============================


function cargarDatos(){


    const guardados =
    JSON.parse(localStorage.getItem("lockersZYMERAL"));



    if(guardados){


        lockers = guardados;


    }


}




cargarDatos();
Object.values(lockers).forEach(lista=>{

    lista.forEach(locker=>{

        if(
            locker.estado==="reservado" &&
            locker.expira
        ){

            const tiempoRestante =
                locker.expira - Date.now();


            if(tiempoRestante <= 0){

                locker.estado="disponible";

                delete locker.expira;

            }
            else{

                setTimeout(()=>{

                    if(
                        locker.estado==="reservado"
                    ){

                        locker.estado="disponible";

                        delete locker.expira;

                        localStorage.setItem(
                            "lockersZYMERAL",
                            JSON.stringify(lockers)
                        );

                        crearMapa();

                        mostrarExito(
                            "Reserva finalizada",
                            "El tiempo de reserva de este casillero terminó."
                        );

                    }

                },tiempoRestante);

            }

        }

    });

});


localStorage.setItem(
    "lockersZYMERAL",
    JSON.stringify(lockers)
);






// ===============================
// CREAR MAPA VISUAL
// ===============================


function crearMapa(){



    mapa.innerHTML="";



    let inicio =
    (paginaActual-1)*lockersPorPagina;



    let final =
    inicio + lockersPorPagina;



    let lista =
    lockers[areaActual].slice(inicio,final);






    lista.forEach(locker=>{


        let div=document.createElement("div");



        div.classList.add(
            "locker",
            locker.estado
        );
        if(locker.estado==="reservado"){

    div.setAttribute(
        "data-tooltip",
        "Reservado temporalmente"
    );

}

if(locker.estado==="ocupado"){

    div.setAttribute(
        "data-tooltip",
        "No disponible"
    );

}



        div.innerHTML =
        locker.numero;



        if(locker.estado!=="ocupado"){


            div.onclick=function(){


                seleccionarLocker(
                    locker,
                    div
                );


            };


        }





        mapa.appendChild(div);



    });



}






crearMapa();







// ===============================
// CAMBIO DE ÁREA
// ===============================


const botonesArea =
document.querySelectorAll(".area");



botonesArea.forEach((boton,index)=>{


    boton.onclick=function(){



        botonesArea.forEach(b=>{

            b.classList.remove("activa");

        });



        boton.classList.add("activa");



        if(index===0){

            areaActual="musica";

        }

        else{

            areaActual="tecnicas";

        }




        paginaActual=1;


        lockerSeleccionado=null;


        crearMapa();



    };


});






// ===============================
// SELECCIONAR LOCKER
// ===============================


function seleccionarLocker(locker,elemento){



    if(locker.estado==="ocupado"){

    alert(
        "Este casillero ya está comprado."
    );

    return;

}


if(locker.estado==="reservado"){

    mostrarAviso(
        "Casillero no disponible",
        "Este casillero está reservado temporalmente."
    );

    return;

}






    document
    .querySelectorAll(".locker")
    .forEach(l=>{

        l.classList.remove(
            "seleccionado"
        );


    });





    elemento.classList.add(
        "seleccionado"
    );




    lockerSeleccionado=locker;




    informacion.innerHTML=`

    <strong>Casillero:</strong>
    ${locker.numero}

    <br><br>

    <strong>Área:</strong>
    ${
        areaActual==="musica"
        ?"Música"
        :"Técnicas"
    }


    <br><br>


    <strong>Estado:</strong>
    ${locker.estado}


    <br><br>


    <strong>Precio:</strong>
    ${locker.precio}


    `;




    comprarLocker.style.display="block";



}
// ===============================
// ABRIR COMPRA DE CASILLERO
// ===============================


comprarLocker.addEventListener("click",()=>{


    if(!lockerSeleccionado){

        alert(
        "Primero seleccione un casillero."
        );

        return;

    }



    document.getElementById("compraModal")
    .style.display="flex";

    document.getElementById("lockerCompra")
    .innerHTML=`

    Casillero seleccionado:
    <strong>
    ${lockerSeleccionado.numero}
    </strong>

    <br>

    Área:
    ${
        areaActual==="musica"
        ?"Música"
        :"Técnicas"
    }

    `;


});

// ===============================
// FINALIZAR COMPRA
// ===============================


document
.getElementById("finalizarCompra")
.addEventListener("click",()=>{



    if(!lockerSeleccionado){


        alert(
        "Seleccione un casillero."
        );


        return;


    }





    lockerSeleccionado.estado="ocupado";



    lockerSeleccionado.precio =
    "₡"+precioCompra.toLocaleString();



    localStorage.setItem(
        "lockersZYMERAL",
        JSON.stringify(lockers)
    );





    document.getElementById(
        "compraModal"
    ).style.display="none";


    crearMapa();

mostrarExito(
    "¡Compra realizada!",
    `Tu casillero ${lockerSeleccionado.numero} ha sido asignado correctamente.`
);

lanzarConfeti();



});








// ===============================
// RESERVA POR 10 MINUTOS
// ===============================


confirmar.addEventListener(
"click",
()=>{



    if(!lockerSeleccionado){


        alert(
        "Seleccione un casillero primero."
        );


        return;


    }






    if(lockerSeleccionado.estado==="ocupado"){


        alert(
        "Este casillero ya está comprado."
        );


        return;


    }






    lockerSeleccionado.estado="reservado";



    lockerSeleccionado.expira =
    Date.now()+600000;






    localStorage.setItem(
        "lockersZYMERAL",
        JSON.stringify(lockers)
    );
mostrarExito(
    "¡Casillero reservado!",
    "Tu casillero ha quedado reservado durante 10 minutos."
);

lanzarConfeti();
    crearMapa();




    iniciarTiempoReserva(
        lockerSeleccionado
    );



});







// ===============================
// CONTROLAR TIEMPO DE RESERVA
// ===============================


function iniciarTiempoReserva(locker){



    setTimeout(()=>{



        if(
        locker.estado==="reservado" &&
        Date.now()>=locker.expira
        ){



            locker.estado="disponible";

            delete locker.expira;



            localStorage.setItem(
            "lockersZYMERAL",
            JSON.stringify(lockers)
            );



            crearMapa();
            lockerSeleccionado = null;



            alert(
            "La reserva del casillero expiró."
            );



        }



    },600000);



}






// ===============================
// PAGINACIÓN DE LOCKERS
// ===============================



const siguiente =
document.createElement("button");


const anterior =
document.createElement("button");



siguiente.innerHTML="→";

anterior.innerHTML="←";



siguiente.className=
"flecha-lockers";


anterior.className=
"flecha-lockers";





document
.querySelector(".selector-area")
.appendChild(anterior);


document
.querySelector(".selector-area")
.appendChild(siguiente);






anterior.onclick=function(){



    if(paginaActual>1){


        paginaActual--;


        crearMapa();


    }



};






siguiente.onclick=function(){



    let totalPaginas =
    Math.ceil(
    lockers[areaActual].length /
    lockersPorPagina
    );



    if(paginaActual<totalPaginas){


        paginaActual++;


        crearMapa();


    }



};
// ===============================
// CERRAR MODAL DE COMPRA
// ===============================


const cerrarCompra =
document.querySelector(".cerrarCompra");


if(cerrarCompra){


    cerrarCompra.onclick=function(){


        document.getElementById(
            "compraModal"
        ).style.display="none";


    };


}






// ===============================
// LOGIN Y REGISTRO
// ===============================


const loginBtn =
document.querySelector(".login");


const registroBtn =
document.querySelector(".registro");



const loginModal =
document.getElementById("loginModal");


const registroModal =
document.getElementById("registroModal");



const cerrar =
document.querySelectorAll(".cerrar");





if(loginBtn){


loginBtn.onclick=function(){


    loginModal.style.display="flex";


};


}




if(registroBtn){


registroBtn.onclick=function(){


    registroModal.style.display="flex";


};


}







cerrar.forEach(btn=>{


    btn.onclick=function(){


        loginModal.style.display="none";


        registroModal.style.display="none";


    };


});






window.addEventListener(
"click",
(e)=>{


    if(e.target===loginModal){


        loginModal.style.display="none";


    }



    if(e.target===registroModal){


        registroModal.style.display="none";


    }



    if(e.target===
document.getElementById("compraModal")){


        document.getElementById(
        "compraModal"
        ).style.display="none";


    }



});








// ===============================
// BOTÓN HERO
// ===============================


const reservar =
document.getElementById(
"reservarAhora"
);



if(reservar){


reservar.onclick=function(){



document
.getElementById("casilleros")
.scrollIntoView({

    behavior:"smooth"

});


};



}







// ===============================
// PREGUNTAS FRECUENTES
// ===============================


const preguntas =
document.querySelectorAll(
".pregunta"
);



preguntas.forEach(p=>{



    const boton =
    p.querySelector(".faq-btn");



    boton.onclick=function(){



        preguntas.forEach(x=>{


            if(x!==p){


                x.classList.remove(
                "activa"
                );


            }


        });




        p.classList.toggle(
        "activa"
        );



    };



});








// ===============================
// FORMULARIO CONTACTO
// ===============================



const formulario =
document.querySelector(
".formulario"
);



if(formulario){



formulario.addEventListener(
"submit",
(e)=>{


e.preventDefault();



alert(
"Mensaje enviado correctamente."
);



formulario.reset();



});



}








// ===============================
// ANIMACIONES SCROLL
// ===============================


const elementos =
document.querySelectorAll(

".card,"+
".beneficio,"+
".panel,"+
".mapa-lockers,"+
".pregunta,"+
".info-contacto,"+
".formulario"

);





const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";


entry.target.style.transform=
"translateY(0)";


}


});



},
{

threshold:.15

});





elementos.forEach(el=>{



el.style.opacity="0";


el.style.transform=
"translateY(35px)";


el.style.transition=".6s";



observer.observe(el);



});








// ===============================
// EFECTO BOTONES
// ===============================


document
.querySelectorAll("button")
.forEach(btn=>{


btn.addEventListener(
"mouseenter",
()=>{


btn.style.transform=
"scale(1.03)";


});


btn.addEventListener(
"mouseleave",
()=>{


btn.style.transform=
"scale(1)";


});


});








// ===============================
// CARGA FINAL
// ===============================


window.addEventListener(
"load",
()=>{


console.log(
"ZYMERAL cargado correctamente."
);


});
/*======================================
        CONFETI
======================================*/

function lanzarConfeti(){

    const cantidad = 70;

    for(let i = 0; i < cantidad; i++){

        const confeti = document.createElement("div");

        confeti.className = "confeti";

        confeti.style.left = Math.random() * 100 + "vw";

        confeti.style.animationDelay =
            Math.random() * 0.5 + "s";

        confeti.style.background =
            ["#F28C28","#A9D46E","#222","#F2A340"]
            [Math.floor(Math.random()*4)];

        document.body.appendChild(confeti);

        setTimeout(()=>{

            confeti.remove();

        },3000);

    }

}
/*======================================
        MENSAJE DE ÉXITO
======================================*/

function mostrarExito(titulo, texto){

    const mensajeExito =
        document.getElementById("mensajeExito");

    const tituloExito =
        document.getElementById("tituloExito");

    const textoExito =
        document.getElementById("textoExito");

    tituloExito.textContent = titulo;

    textoExito.textContent = texto;

    mensajeExito.classList.add("mostrar");

}

const cerrarExito =
    document.getElementById("cerrarExito");

const aceptarExito =
    document.getElementById("aceptarExito");

if(cerrarExito){

    cerrarExito.addEventListener("click",()=>{

        document
        .getElementById("mensajeExito")
        .classList.remove("mostrar");

    });

}

if(aceptarExito){

    aceptarExito.addEventListener("click",()=>{

        document
        .getElementById("mensajeExito")
        .classList.remove("mostrar");

    });

}

/*======================================
        MÉTODOS DE PAGO
======================================*/

const metodosPago =
document.querySelectorAll(".metodo-pago");

const pagoTarjeta =
document.getElementById("pagoTarjeta");

const pagoTransferencia =
document.getElementById("pagoTransferencia");


metodosPago.forEach(metodo=>{

    metodo.addEventListener("click",()=>{

        metodosPago.forEach(m=>{

            m.classList.remove("activo");

        });

        metodo.classList.add("activo");

        const tipo =
        metodo.dataset.metodo;


        if(tipo==="tarjeta"){

            pagoTarjeta.style.display="block";

            pagoTransferencia.style.display="none";

        }


        if(tipo==="transferencia"){

            pagoTarjeta.style.display="none";

            pagoTransferencia.style.display="block";

        }

    });

});
// ===============================
// TIPO DE CLIENTE
// ===============================

const clienteNuevo =
document.getElementById("clienteNuevo");

const clienteAntiguo =
document.getElementById("clienteAntiguo");

const precioLocker =
document.getElementById("precioLocker");

let precioCompra = 20000;


function actualizarPrecio(){

    precioLocker.textContent =
        "Precio: ₡" +
        precioCompra.toLocaleString("es-CR");

}


if(clienteNuevo){

    clienteNuevo.addEventListener("click",()=>{

        precioCompra = 20000;

        clienteNuevo.classList.add("seleccionado");

        clienteAntiguo.classList.remove(
            "seleccionado"
        );

        actualizarPrecio();

    });

}


if(clienteAntiguo){

    clienteAntiguo.addEventListener("click",()=>{

        precioCompra = 15000;

        clienteAntiguo.classList.add(
            "seleccionado"
        );

        clienteNuevo.classList.remove(
            "seleccionado"
        );

        actualizarPrecio();

    });

}