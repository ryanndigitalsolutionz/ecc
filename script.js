const itemInput = document.querySelector('input[type="text"]');
const priceInput = document.querySelector('input[type="number"]');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const shoppingListDiv = document.getElementById('shoppingList');

let shoppingList = [];

addBtn.addEventListener('click', () => {
  const itemName = itemInput.value.trim();
  const itemPrice = priceInput.value.trim();

  if(itemName && itemPrice){
    shoppingList.push({ name: itemName, price: itemPrice, purchased: false });
    renderList();
    itemInput.value = '';
    priceInput.value = '';
  }
});

function renderList() {
  shoppingListDiv.innerHTML = '';
  shoppingList.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'item-card';

    card.innerHTML = `
      <p class="${item.purchased ? 'purchased' : ''}">${item.name}</p>
      <p class="${item.purchased ? 'purchased' : ''}" style="color:green">Ksh ${item.price}</p>
      <label>
        <input type="checkbox" ${item.purchased ? 'checked' : ''}>
        Mark as purchased
      </label>
    `;

    const checkbox = card.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
      shoppingList[index].purchased = checkbox.checked;
      renderList();
    });

    shoppingListDiv.appendChild(card);
  });
}

clearBtn.addEventListener('click', () => {
  shoppingList = [];
  renderList();
});

