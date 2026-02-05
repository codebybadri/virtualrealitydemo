
const headsetAddButton = document.getElementById("vr-headset");
const headsetItem = document.getElementById("vr-headset-1");
const comboPackItem = document.getElementById("vr-headset-2");
const totalAmount = document.getElementById("total-amount");
const cartButton = document.getElementById("cart-button");
const cartTab = document.getElementById("cart-tab");
let id = null;
function addHeadsetToCart() {
    if (headsetItem.style.display === "" || headsetItem.style.display === "none") {
        headsetItem.style.display = "flex";
        increaseTotalAmount(75000);
        if (cartTab.classList.contains("close")) {
            animatecartOpen();
            cartTab.classList.remove("close");
    }
    }
    else {
        increaseHeadsetQuantity();
    }
}
function addComboPackToCart() {
    if (comboPackItem.style.display === "" || comboPackItem.style.display === "none") {
        comboPackItem.style.display = "flex";
        increaseTotalAmount(90000);
        if (cartTab.classList.contains("close")) {
            animatecartOpen();
            cartTab.classList.remove("close");
        }
    }
    else {
        increaseComboQuantity();
    }
}
function increaseHeadsetQuantity() {
    const headsetCountElement = document.getElementById("headset-count");
    let headsetCount = parseInt(headsetCountElement.textContent);
    headsetCount += 1;
    headsetCountElement.textContent = headsetCount;
    increaseTotalAmount(75000);
}
function decreaseHeadsetQuantity() {
    const headsetCountElement = document.getElementById("headset-count");
    let headsetCount = parseInt(headsetCountElement.textContent);
    if (headsetCount > 1) {
        headsetCount -= 1;
        headsetCountElement.textContent = headsetCount;
        decreaseTotalAmount(75000);
    }
    else {
        headsetItem.style.display = "none";
        decreaseTotalAmount(75000);
    }
}
function increaseComboQuantity() {
    const comboCountElement = document.getElementById("combo-count");
    let comboCount = parseInt(comboCountElement.textContent);
    comboCount += 1;
    comboCountElement.textContent = comboCount;
    increaseTotalAmount(90000);
}
function decreaseComboQuantity() {
    const comboCountElement = document.getElementById("combo-count");
    let comboCount = parseInt(comboCountElement.textContent);
    if (comboCount > 1) {
        comboCount -= 1;
        comboCountElement.textContent = comboCount;
        decreaseTotalAmount(90000);
    }
    else {
        comboPackItem.style.display = "none";
        decreaseTotalAmount(90000);
    }
}
function increaseTotalAmount(amount) {
    let currentTotal = parseInt(totalAmount.textContent);
    currentTotal += amount;
    totalAmount.textContent = currentTotal;
}
function decreaseTotalAmount(amount) {
    let currentTotal = parseInt(totalAmount.textContent);
    currentTotal -= amount;
    totalAmount.textContent = currentTotal;
}
function toggleCart() {
    if (cartTab.classList.contains("close")) {
        animatecartOpen();
        cartTab.classList.remove("close");
    }
    else {
        animatecartClose();
        cartTab.classList.add("close");
    }
}
function animatecartOpen() {
    let pos = -400;
    clearInterval(id);
    id = setInterval(frame, 5);
    function frame() {
        if (pos == 0){
            clearInterval(id);
        }
        else {
            pos += 4;
            cartTab.style.right = pos + "px";
        }
    }
}
function animatecartClose() {
    
    let pos = 0;
    clearInterval(id);
    id = setInterval(frame, 5);
    function frame() {
        if (pos == -400){
            clearInterval(id);
        }
        else {
            pos -= 4;
            cartTab.style.right = pos + "px";
        }
    }
}