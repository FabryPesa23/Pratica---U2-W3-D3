const libraryURL = "https://striveschool-api.herokuapp.com/books";

const getData = function () {
  fetch(libraryURL)
    .then((response) => {
      console.group("RESPONSE", response);

      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore nella response ottenuta dal server");
      }
    })

    .then((arrayOfBooks) => {
      console.log("ARRAY LIBRI", arrayOfBooks);

      const bookList = document.getElementById("book");
      for (let i = 0; i < arrayOfBooks.length; i++) {
        bookList.innerHTML += `

            <div class="card" style="width: 18rem;">
  <img src="${arrayOfBooks[i].img}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${arrayOfBooks[i].title}</h5>
    <p class="card-text">${arrayOfBooks[i].price}</p>
    <a href="#" class="btn btn-primary">Scarta</a>
  </div>
</div>

            `;
      }
    });
};

getData()
