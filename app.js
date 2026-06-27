let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

btn.addEventListener("click", () => {
    let item = document.createElement("li");
    item.innerText = input.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "Delete";
    delbtn.classList.add("delete");

    delbtn.addEventListener("click", function () {
        console.log("clicked");
        item.remove();
    });

    item.appendChild(delbtn);
    ul.appendChild(item);

    input.value = "";
});