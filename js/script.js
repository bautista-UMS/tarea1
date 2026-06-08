function verificar(){

    let nombre=document.getElementById("nombre").value;
    let apellido=document.getElementById("apellido").value;
    let edad=document.getElementById("edad").value;
    let correo=document.getElementById("correo").value;
    let telefono=document.getElementById("telefono").value;
    let ciudad=document.getElementById("ciudad").value;
    let direccion=document.getElementById("direccion").value;

    if(nombre=="" ||
       apellido=="" ||
       edad=="" ||
       correo=="" ||
       telefono=="" ||
       ciudad=="" ||
       direccion=="")
    {
        document.getElementById("mensaje").innerHTML=
        "❌ Faltan datos por llenar";
    }
    else
    {
        document.getElementById("mensaje").innerHTML=
        "✅ Formulario completado correctamente";
    }
}

function convertir(){

    let bo = parseInt(document.getElementById("bo").value);
    let num = document.getElementById("num").value;
    let bd = parseInt(document.getElementById("bd").value);

    if(isNaN(bo) || isNaN(bd) || num==""){

        document.getElementById("resultado").innerHTML =
        "Complete todos los campos";

        return;
    }

    let decimal = parseInt(num, bo);

    if(isNaN(decimal)){

        document.getElementById("resultado").innerHTML =
        "Número inválido para la base origen";

        return;
    }

    let res = decimal.toString(bd).toUpperCase();

    document.getElementById("resultado").innerHTML =
    "Resultado: " + res;
}