const data = JSON.parse(localStorage.getItem("data") || "[]");

function addTodo() {
  const todo = document.getElementById("inp").value;

  if (todo.trim() === "") {
    alert("Enter Your todo first..");
    return;
  }

  data.push(todo);

  localStorage.setItem("data", JSON.stringify(data));

  document.getElementById("inp").value = "";
  display();
}

function display() {
  const pE = document.getElementById("ul");
  pE.innerHTML = "";

  data.forEach((value, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = value;

    const edit = document.createElement("button");
    edit.textContent = "Edit";

    const del = document.createElement("button");
    del.textContent = "Delete";

    // EDIT
    edit.onclick = function () {
      const newData = prompt("Enter your todo", value);

      if (newData && newData.trim() !== "") {
        data[index] = newData;
        localStorage.setItem("data", JSON.stringify(data));
        display();
      }
    };

    // DELETE
    del.onclick = function () {
      data.splice(index, 1);
      localStorage.setItem("data", JSON.stringify(data));
      display();
    };

    li.appendChild(span);
    li.appendChild(edit);
    li.appendChild(del);
    pE.appendChild(li);
  });
}

window.onload = display;