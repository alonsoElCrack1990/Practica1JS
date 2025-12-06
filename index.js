$(document).ready(function(){
    const url = "https://my-json-server.typicode.com/dp-danielortiz/dptest_jsonplaceholder/items";
    $.ajax({
        url: url,
        method: "GET",
        dataType: "json",
        success: function(data){
            const palabra = "red"; //palabra a buscar
            //se realiza filtro por palabra red
            const filtro = data.filter(item => 
                item.color.toLowerCase().includes(palabra.toLowerCase())
            );

            $("#resultado").text(JSON.stringify(filtro, null, 2)); //asigna el resultado con formato json

            console.log("success");
        },
        error: function(xhr, status, error){
            $("#resultado").text("Error: " + error);
            console.log("error: " + error);
        }
    });
})