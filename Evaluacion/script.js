function fillTable(data) {
  let key = 1;
  let table = "";
  let characters = data.results;


  const translations = {
    "Alive": "Vivo",
    "Dead": "Muerto",
    "unknown": "Desconocido", 
    "Human": "Humano",
    "Alien": "Alienígena"
  };

  for (let i = 0; i < characters.length; i++) {
    let item = characters[i];


    let statusTranslated = translations[item.status] || item.status;
    let speciesTranslated = translations[item.species] || item.species;

    table += `
      <tr>
        <td>${key++}</td>
        <td>${item.name}</td>
        <td>${statusTranslated}</td>
        <td>
          <button 
            class="btn btn-primary btn-sm btn-ver-info" 
            data-bs-toggle="modal" 
            data-bs-target="#characterModal"
            data-name="${item.name}"
            data-image="${item.image}"
            data-status="${statusTranslated}"
            data-species="${speciesTranslated}">
            <i class="bi bi-eye"></i>
          </button>
        </td>
      </tr>
    `;
  }
  $("#Rickandmorty").html(table);
}

$(document).on("click", "#procesar", function() {
  fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {

      fillTable(data);
      if ($.fn.DataTable.isDataTable('#tabla')) {
        $('#tabla').DataTable().destroy();
      }
      $('#tabla').DataTable();
    })
    .catch(error => console.error('Error:', error));
});


$(document).on("click", ".btn-ver-info", function() {
    
    const name = $(this).data("name");
    const imageUrl = $(this).data("image");
    const status = $(this).data("status")
    const species = $(this).data("species");
  

    
    $("#modalCharacterName").text(name);
    $("#modalCharacterImage").attr("src", imageUrl);
    $("#modalCharacterStatus").text(`Estado: ${status}`);
    $("#modalCharacterSpecies").text(`Especie: ${species}`);
});