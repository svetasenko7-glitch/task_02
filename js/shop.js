fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="card">
          <img src="${product.img}" alt="${product.title}">
          <p class="title">${product.title}</p>
          <p class="desc">${product.description}</p>
          <p class="price">${product.price} ₽</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="amount">Кол-во
            <input type="number" name="amount" value="0" min="0" max="10">
          </p>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));
