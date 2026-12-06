const input = document.getElementById("input")
const button = document.getElementById("button")
const list = document.getElementById("list")
const clearButton = document.getElementById("clearBtn")

button.addEventListener("click", () => {
    const listItem = document.createElement("li")
    listItem.innerHTML = `${input.value} <hr>`
    listItem.style.color = "white"
    listItem.style.listStyle = "none"
    listItem.style.margin = "10px"
    list.appendChild(listItem)
    input.value = ""
})

clearButton.addEventListener("click", () => {
    list.innerHTML = ""
    input.value = ""
})