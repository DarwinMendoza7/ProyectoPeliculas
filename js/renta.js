$(document).ready(function () {
    const precioPorDia = 2.50;

    //Cargar películas desde el JSON
    $.ajax({
        url: "../data/peliculas.json",
        method: "GET",
        dataType: "json",
        success: function (peliculas){
            let html = "";

            peliculas.forEach(function(peli){
                html += `
                  <div class="form-check mb-2">
                    <input class="form-check-input pelicula-check" type="checkbox"
                        value="${peli.id}" id="peli-${peli.id}"
                        data-titulo="${peli.titulo}">
                    <label class="form-check-label" for="peli-${peli.id}">
                      <strong>${peli.titulo}</strong> - ${peli.generos.join(", ")}
                    </label>
                  </div>`;
            });

            $("#lista-peliculas-renta").html(html);
        },
        error: function () {
            $("#lista-peliculas-renta").html(`
                <div class="alert alert-danger">
                  No se pudieron cargar las películas. Intenta nuevamente.
                </div>
            `);
        }
    });

    //Manejar envío del formulario
    $("#form-renta").on("submit", function (e) {
        e.preventDefault();

        //Obtener datos del cliente
        const nombre = $("#nombre").val();
        const email = $("#email").val();
        const telefono = $("#telefono").val();

        //Obtener películas seleccionadas
        const peliculasSeleccionadas = [];
        $(".pelicula-check:checked").each(function () {
            peliculasSeleccionadas.push({
                id: $(this).val(),
                titulo: $(this).data("titulo")
            });
        });

        //Validar que se haya seleccionado al menos una película
        if(peliculasSeleccionadas.length === 0){
            alert("Por favor, selecciona al menos una película");
            return;
        }

        //Obtener días y forma de pago
        const dias = parseInt($("#dias").val());
        const formaPago = $("input[name='pago']:checked").val();

        //Calcular total
        const total = (peliculasSeleccionadas.length * precioPorDia * dias).toFixed(2);

        //Llenar el modal con los datos
        $("#modal-nombre").text(nombre);
        $("#modal-email").text(email);
        $("#modal-telefono").text(telefono);
        $("#modal-dias").text(dias);
        $("#modal-pago").text(formaPago);
        $("#modal-total").text(total);

        //Generar lista de películas en el modal
        let listaPeliculas = "";
        peliculasSeleccionadas.forEach(function (peli) {
            listaPeliculas += `
              <li class="list-group-item">
                ${peli.titulo} - $${(precioPorDia * dias).toFixed(2)}
                </li>`;
        });
        $("#modal-peliculas").html(listaPeliculas);

        //Mostrar el modal
        const modal = new bootstrap.Modal(document.getElementById('modalConfirmacion'));
        modal.show();
    });
});