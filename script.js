function showMessage() {
    alert("Welcome to the big website project!");
}

function submitForm() {
    alert("Form submitted successfully!");
    return false;
}

function addData() {
    let list = document.getElementById("dataList");
    let item = document.createElement("li");
    item.textContent = "New Data " + (list.children.length + 1);
    list.appendChild(item);
}