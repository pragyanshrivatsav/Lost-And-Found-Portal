let items = JSON.parse(localStorage.getItem("items")) || [];
function addItem() {
    let itemName = document.getElementById("itemName").value;
    let itemType = document.getElementById("itemType").value;
    let location = document.getElementById("location").value;
    let contact = document.getElementById("contact").value;

    if(itemName === "" || location === "" || contact === ""){
        alert("Fill all fields");
        return;
    }

    let item = {
        itemName,
        itemType,
        location,
        contact
    };

    items.push(item);

    localStorage.setItem("items", JSON.stringify(items));

    displayItems();

    document.getElementById("itemName").value = "";
    document.getElementById("location").value = "";
    document.getElementById("contact").value = "";
}

function displayItems() {

    let searchValue =
    document.getElementById("search").value.toLowerCase();

    let output = "";

    for(let item of items){

        if(
            item.itemName
            .toLowerCase()
            .includes(searchValue)
        ){

            output += `
            <div class="card">
                <h3>${item.itemType}: ${item.itemName}</h3>
                <p>Location: ${item.location}</p>
                <p>Contact: ${item.contact}</p>
            </div>
            `;
        }
    }

    document.getElementById("itemsList").innerHTML = output;
}

displayItems();
