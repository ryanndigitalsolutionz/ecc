let shoppingList = [];

const renderList = () => {
  const listDiv = document.getElementById("list");
  listDiv.innerHTML = "";

  shoppingList.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item";

    const name = document.createElement("p");
    name.textContent = item.name;
    if (item.purchased) name.classList.add("purchased");

    const price = document.createElement("p");
    price.textContent = `Ksh. ${item.price}`;
    if (item.purchased) price.classList.add("purchased");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.purchased;
    checkbox.addEventListener("change", () => {
      shoppingList[index].purchased = checkbox.checked;
      renderList();
    });

    const label = document.createElement("label");
    label.textContent = " Mark as purchased";
    label.prepend(checkbox);

    div.appendChild(name);
    div.appendChild(price);
    div.appendChild(label);

    listDiv.appendChild(div);
  });
};

document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("itemName").value;
  const price = document.getElementById("itemPrice").value;

  if (name && price) {
    shoppingList.push({ name, price, purchased: false });
    document.getElementById("itemName").value = "";
    document.getElementById("itemPrice").value = "";
    renderList();
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  shoppingList = [];
  renderList();
});