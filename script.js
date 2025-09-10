let postBtn = document.getElementById("postBtn")
let firstName = document.getElementById("firstName")
let numberInp = document.getElementById("NumberInp")
let parent = document.getElementById("parent")
let modal = document.getElementById("modal")
let updateName = document.getElementById("updateName")
let updatePrice = document.getElementById("updatePrice")
let updateButton = document.getElementById("updateButton")
let cancel = document.getElementById("Cancel")

cancel.addEventListener("click", () => {
    modal.style.display = "none"
});

let updateId;

let getData = async function () {

    parent.innerHTML = ""
    let response = await fetch("https://68bab9c084055bce63eff654.mockapi.io/api/v1/Products", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        }
    }
    );
    let data = await response.json();

    return data

}


async function renderData() {

    let data = await getData()

    console.log(data)




    data.forEach((value) => {
        let div = document.createElement("div");
        div.classList.add("flex")

        let editBtn = document.createElement("button")
        let deleteBtn = document.createElement("button")



        editBtn.textContent = "Edit"

        editBtn.addEventListener("click", () => {
            modal.style.display = "flex"

            updateId = value.id;
        });

        deleteBtn.textContent = "Delete"

        div.innerHTML = `
           <div class="flex items-center pt-[75px] pl-[100px] gap-[20px]">
                <img width="60" src="${value.avatar}" alt="">
                <h1 class="text-[20px] font-normal">${value.name}</h1>
                <span>${value.price}</span>
                
            </div>
        `;
        div.appendChild(editBtn)
        div.appendChild(deleteBtn)

        deleteBtn.addEventListener("click", () => {
            deleteButton(value)
        });

        parent.appendChild(div);
    })
}

renderData()



let postData = async function () {
    let response = await fetch("https://68bab9c084055bce63eff654.mockapi.io/api/v1/Products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: firstName.value,
            price: numberInp.value
        }),
    }
    );

    renderData()
    console.log(response);
}


postBtn.addEventListener("submit", (e) => {
    e.preventDefault();

    console.log(firstName.value)
    console.log(numberInp.value)
    postData()
})

 async function deleteButton(value) {
    console.log("salom")
    await fetch(`
        https://68bab9c084055bce63eff654.mockapi.io/api/v1/Products/${value.id}
        `, {
        method: "DELETE",
        headers: {
            "Content-Type": "Application/json"
        }
    })
    renderData()
}

updateButton.addEventListener("click", async () => {
    await fetch(`https://68bab9c084055bce63eff654.mockapi.io/api/v1/Products/${updateId}`,
      {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: updateName.value,
            price: updatePrice.value,
        }),
      }
    ).then((response) => {
        console.log(response);
        
        if (response.ok === true) {
            modal.style.display = "none"
            updateName.value = ""
            updatePrice.value = ""
        }
    });

    renderData();
})