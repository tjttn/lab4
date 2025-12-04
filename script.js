// сортировка
document.querySelectorAll(".dropdown-content a").forEach(link => {
  link.addEventListener("click", () => {
    const filter = link.getAttribute("data-filter");
    const cards = document.querySelectorAll(".order-card");

    cards.forEach(card => {
      if (filter === "all") {
        card.style.display = "block";
      } else {
        card.style.display = card.classList.contains(filter) ? "block" : "none";
      }
    });
  });
});

// модальное окно
const modal = document.getElementById("modal");
const openBtn = document.querySelector(".add-button");
const closeBtn = document.getElementById("closeModal");
const createBtn = document.getElementById("createCard");

openBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// поля
const fields = {
  status: document.getElementById("status"),
  orderNum: document.getElementById("orderNumber"),
  weight: document.getElementById("weight"),
  price: document.getElementById("price"),
  driverName: document.getElementById("driverName"),
  driverCarType: document.getElementById("driverCarType"),
  driverCarNum: document.getElementById("driverCarNumber"),
  avatar: document.getElementById("avatar")
};

// убрать красное при вводе
Object.values(fields).forEach(field => {
  field.addEventListener("input", () => {
    field.classList.remove("input-error");
  });
});

// создание карточки
createBtn.onclick = () => {
  let valid = true;

  const allowedStatuses = ["В пути", "Доставлен", "Отменён", "Опаздывает"];

  // проверка всех полей
  Object.values(fields).forEach(field => {
    if (field.value.trim() === "") {
      field.classList.add("input-error");
      valid = false;
    }
  });

  // проверка статуса
  if (!allowedStatuses.includes(fields.status.value.trim())) {
    fields.status.classList.add("input-error");
    valid = false;
  }

  if (!valid) return;

  let status = fields.status.value.trim();
  let statusClass = "";
  if (status === "В пути") statusClass = "in-progress";
  if (status === "Доставлен") statusClass = "delivered";
  if (status === "Отменён") statusClass = "canceled";
  if (status === "Опаздывает") statusClass = "delayed";

  const card = document.createElement("div");
  card.className = `order-card ${statusClass}`;
  card.innerHTML = `
    <span class="status">${status}</span>
    <p class="order-number">Заказ номер № ${fields.orderNum.value.trim()}</p>

    <div class="order-info">
      <div class="info-block">
        <span class="label">Вес:</span>
        <span class="value">${fields.weight.value.trim()}</span>
      </div>
      <div class="info-block">
        <span class="label">Цена:</span>
        <span class="value">${fields.price.value.trim()}</span>
      </div>
    </div>

    <hr>

    <div class="driver">
      <img src="${fields.avatar.value.trim()}" alt="driver">
      <div class="driver-info">
        <p class="driver-name">${fields.driverName.value.trim()}</p>
        <p class="driver-car">${fields.driverCarType.value.trim()} · ${fields.driverCarNum.value.trim()}</p>
      </div>
    </div>
  `;

  document.getElementById("orders-container").appendChild(card);

  modal.style.display = "none";

  // очистка формы
  Object.values(fields).forEach(f => f.value = "");
};