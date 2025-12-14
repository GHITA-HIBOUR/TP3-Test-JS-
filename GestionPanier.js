const nameInput = document.getElementById("PName");
const qtyInput = document.getElementById("Pqty");
const addB = document.getElementById("add");

const List = document.getElementById("List");
const Msg = document.getElementById("Msg");
const totalS = document.getElementById("total");

let total = 0;

addB.addEventListener("click", addProduct);

function addProduct() {

    if (nameInput.value === "" || qtyInput.value === "") {
        alert("remplir les champs");
        return;
    }

    Msg.style.display = "none";

    const li = document.createElement("li");

    const namePRODUCT = document.createElement("span");
    namePRODUCT.innerText = nameInput.value;

    const qtyPRODUCT = document.createElement("span");
    qtyPRODUCT.innerText = qtyInput.value;

    const plus = document.createElement("button");
    plus.innerText = "+";

    const moins = document.createElement("button");
    moins.innerText = "-";

    const del = document.createElement("button");
    del.innerText = "X";

    li.appendChild(namePRODUCT);
    li.appendChild(qtyPRODUCT);
    li.appendChild(plus);
    li.appendChild(moins);
    li.appendChild(del);

    List.appendChild(li);

    total += Number(qtyInput.value);
    totalS.innerText = total;

    plus.addEventListener("click", () => {
        qtyPRODUCT.innerText++;
        total++;
        totalS.innerText = total;
    });

    moins.addEventListener("click", () => {
        if (qtyPRODUCT.innerText > 1) {
            qtyPRODUCT.innerText--;
            total--;
        } else {
            li.remove();
            total--;
        }
        totalS.innerText = total;
        checkEmpty();
    });

    del.addEventListener("click", () => {
        total -= Number(qtyPRODUCT.innerText);
        li.remove();
        totalS.innerText = total;
        checkEmpty();
    });

    nameInput.value = "";
    qtyInput.value = "";
}

function checkEmpty() {
    if (List.children.length === 0) {
        Msg.style.display = "block";
    }
}
