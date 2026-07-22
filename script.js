/*======================================
        ZYMERAL SECURE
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
// PRECIO CLIENTE NUEVO / ANTIGUO
// ===============================


let precioCompra=20000;



const precioNuevo =
document.getElementById("precioNuevo");


const precioAntiguo =
document.getElementById("precioAntiguo");




precioNuevo.onclick=function(){


    precioCompra=20000;


    document.getElementById(
        "precioLocker"
    ).innerHTML=

    "Precio: ₡20 000";


};





precioAntiguo.onclick=function(){


    precioCompra=15000;


    document.getElementById(
        "precioLocker"
    ).innerHTML=

    "Precio: ₡15 000";


};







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





    alert(
    "Compra realizada correctamente. Casillero asignado."
    );




    crearMapa();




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





    alert(
    "Casillero reservado por 10 minutos."
    );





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
"ZYMERAL SECURE cargado correctamente."
);


});