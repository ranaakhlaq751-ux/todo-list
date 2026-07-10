let input = document.getElementById("input");
let list = document.getElementById("list");
let addBtn = document.getElementById("add-btn");
let updateBtn = document.getElementById("update_btn");

let currentEditItem = null;

function additem() {
    let inputValue = input.value.trim();

    if (inputValue === "") {
        alert("Please enter your todo");
        return;
    }

    let liElement = document.createElement("li");

    liElement.innerHTML = `
        <span>${inputValue}</span>
        <div class="action-btns">
            <button class="edit-btn" onclick="edititem(event)">Edit</button>
            <button class="delete-btn" onclick="delitem(event)">Delete</button>
        </div>
    `;

    list.appendChild(liElement);
    input.value = "";
}

function delitem(event) {
    let liElement = event.target.closest("li");
    liElement.remove();

    if (currentEditItem === liElement) {
        currentEditItem = null;
        input.value = "";
        updateBtn.classList.add("hide");
        addBtn.classList.remove("hide");
    }
}

function edititem(event) {
    let liElement = event.target.closest("li");
    let textElement = liElement.querySelector("span");

    input.value = textElement.innerText;
    currentEditItem = liElement;

    updateBtn.classList.remove("hide");
    addBtn.classList.add("hide");
}

function updateItem() {
    let inputValue = input.value.trim();

    if (inputValue === "") {
        alert("Please enter updated todo");
        return;
    }

    if (currentEditItem !== null) {
        let textElement = currentEditItem.querySelector("span");
        textElement.innerText = inputValue;
    }

    input.value = "";
    currentEditItem = null;

    updateBtn.classList.add("hide");
    addBtn.classList.remove("hide");
}