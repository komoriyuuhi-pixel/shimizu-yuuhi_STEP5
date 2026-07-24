const textinput = document.getElementById('textinput');
const button2 = document.getElementById('button2');
const displayarea = document.getElementById('displayarea');

button2.addEventListener("click", function () {

    const text = textinput.value;

    if (text === "") {
        alert("入力値が空です。");
        return;
    }

    displayarea.textContent = text;
    displayarea.classList.toggle("highlight");

});


const button1 = document.getElementById('button1');
const colors = ["lightblue", "lightgreen", "lightcoral"];
let colorIndex = 0;

button1.addEventListener("click", function () {

    displayarea.style.backgroundColor = colors[colorIndex];

    colorIndex++;

    if (colorIndex >= colors.length) {
        colorIndex = 0;
    }
});

const button3 = document.getElementById('button3');
const table = document.querySelector('table');
const rowConst = document.getElementById('rowConst');

button3.addEventListener("click", function () {
        const tabletext = textinput.value;

        const row = table.insertRow();
        const cell1 = row.insertCell();
        cell1.textContent = tabletext;

        const cell2 = row.insertCell();
        const deletebutton = document.createElement("button");
        deletebutton.textContent = "削除";
        cell2.appendChild(deletebutton);

    deletebutton.addEventListener("click", function () {
        row.remove();

        rowConst.textContent = "現在の行数" + (table.rows.length - 1) +"件";

        if (table.rows.length < 4) {
            button2.style.display = "";
        }

    });

        if (table.rows.length > 4) {
        table.rows[1].remove();
        }

        rowConst.textContent = "現在の行数" + (table.rows.length - 1) +"件";
    
        if (table.rows.length >= 4) {
        button2.style.display = "none";
        }

});

for (let i = 1; i <= 5; i++) {
    console.log(i);
}