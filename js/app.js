$(document).ready(function () {
  //Mostrar spinner y ocultar lista inicialmente
  $("#spinner").show();
  $("#lista-peliculas").hide();

  //Simular retraso de 5 segundos antes de hacer la petición AJAX
  setTimeout(function(){
    $.ajax({
      url: "data/peliculas.json",
      method: "GET",
      dataType: "json",
      success: function (peliculas) {
        let html = "";
        //Fecha actual
        const hoy = new Date();
        peliculas.forEach(function (peli) {

          //Convertir fecha de estreno a objeto Date
          const fechaEstreno = new Date(peli.estreno);
          //Calcula la diferencia en días
          const diferenciaMiliSegundos = hoy - fechaEstreno;
          const diferenciaDias = diferenciaMiliSegundos / (1000 *60*60*24);
          // Determinamos si es estreno o cartelera
          const esEstreno = diferenciaDias <=30;
          //Precio a mostrar
          const precio = esEstreno ? peli.precios.estreno : peli.precios.normal;
          
          //Texto y clase para badge
          const badgeTexto = esEstreno 
          ? `Estreno - $${peli.precios.estreno.toFixed(2)}`
          : `En Cartelera - $${peli.precios.normal.toFixed(2)}`;
          const badgeClase = esEstreno ? "bg-danger" : "bg-success";
        
          html += `
            <div class="col-md-4">
              <div class="card h-100 shadow">
                <img src="img/${peli.imagen}" class="card-img-top" alt="${peli.titulo}">
                <div class="card-body">
                  <h5 class="card-title">${peli.titulo}</h5>
                  <span class="badge ${badgeClase}">${badgeTexto}</span>
                  <p class="card-text">${peli.generos.join(", ")}</p>
                  <a href="pages/detalle.html?id=${peli.id}" class="btn btn-primary">Ver más</a>
                </div>
              </div>
            </div>`;
        });
        $("#lista-peliculas .row").html(html);
        //Ocultar spinner y mostrar lista de películas
        $("#spinner").css("display","none");
        $("#lista-peliculas").show();
      },
      error: function (xhr,status,error) {
        console.error("Error al cargar las películas:", error);
        $("#spinner").css("display", "none");
        $("#lista-peliculas").show();
        $("#lista-peliculas .row").html(`
          <div class="col-12">
            <div class="alert alert-danger text-center" role="alert">
             No se pudo cargar la lista de películas. Intenta nuevamente más tarde.
            </div>
          </div>
        `);
      },
    });
  }, 5000);
});
  