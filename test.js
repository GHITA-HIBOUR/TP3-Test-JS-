

const tasks = [];
const inputtask = document.querySelector("#id2");
const btnadd = document.querySelector("#id3");

btnadd.addEventListener("click", clickandle);

function clickandle() {
    if (inputtask.value === "") {
        alert("Merci de donner une tache !");
        return;
    }

    const ullist = document.querySelector("#id5");
        const tache = document.createElement("li");
    tache.innerText = inputtask.value;

    inputtask.value = ""; 

    ullist.appendChild(tache);
    tasks.push(tache);

    
    const badone = document.createElement("button");
    badone.textContent = "done";
    tache.appendChild(badone);

    badone.addEventListener("click", () => {
        tache.classList.add("done");
    });
}
