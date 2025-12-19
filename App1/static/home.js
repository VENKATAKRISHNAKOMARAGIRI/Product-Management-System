console.log("connected ");

let Form_submit = document.getElementById("Form");
let table_body = document.getElementById("employee-tbody");

function Load_products() {
    async function Get() {
        try {
            let get_url = await fetch("/api/get-products/");
            let response = await get_url.json();
            let data = response.pro;

            document.getElementById("product-count").textContent = data.length;

            table_body.innerHTML = "";

            data.forEach((element) => {
                table_body.innerHTML += `
                    <tr>  
                        <td data-label="ID">${element.id}</td>
                        <td data-label="Product">${element.name}</td>
                        <td data-label="Description">${element.desc}</td>
                        <td data-label="Price">$${element.price}</td>
                        <td data-label="Image">
                        <div class="product-img-wrapper">
                        <img src="${element.img}" 
                        onerror="this.src='https://via.placeholder.com/80?text=No+Image'"/>
                        </div>
                        </td>

                        <td data-label="Actions">
                            <div class="actions">
                                <button class="emp-edit-btn" data-id="${element.id}">Edit</button> 
                                <button class="emp-delete-btn" data-id="${element.id}">Delete</button>
                            </div>
                        </td>
                    </tr>`;
            });

            attachEditEvents();
            attachDeleteEvents();

        } catch (err) {
            console.log(err);
        }
    }
    Get();
}

Form_submit.addEventListener("submit", (event) => {
    event.preventDefault();

    let New_Products = {
        p_name: document.getElementById("p_name").value,
        p_desc: document.getElementById("p_desc").value,
        p_price: document.getElementById("p_price").value,
        p_cat: document.getElementById("p_cat").value,
        p_img: document.getElementById("p_img").value
    };

    async function Post() {
        await fetch("/api/post-products/", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(New_Products)
        });

        Load_products();
        Form_submit.reset();
    }
    Post();
});

// DELETE PRODUCT
function attachDeleteEvents() {
    document.querySelectorAll(".emp-delete-btn").forEach((btn) => {
        btn.addEventListener("click", async function () {
            let id = this.dataset.id;

            if (confirm("Delete this product?")) {
                await fetch(`/api/delete-product/${id}/`, {
                    method: "DELETE",
                });

                Load_products();
            }
        });
    });
}

// EDIT PRODUCT
let edit_id = null;

function attachEditEvents() {
    document.querySelectorAll(".emp-edit-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            edit_id = this.dataset.id;

            let row = this.closest("tr").children;

            document.getElementById("edit_name").value = row[1].innerText;
            document.getElementById("edit_desc").value = row[2].innerText;
            document.getElementById("edit_price").value = row[3].innerText.replace("$", "");
            document.getElementById("edit_img").value = row[4].querySelector("img").src;

            document.getElementById("editModal").style.display = "flex";
        });
    });
}

// SAVE EDIT
document.getElementById("editForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    let updated_data = {
        p_name: document.getElementById("edit_name").value,
        p_desc: document.getElementById("edit_desc").value,
        p_price: document.getElementById("edit_price").value,
        p_cat: "",
        p_img: document.getElementById("edit_img").value
    };

    await fetch(`/api/update-product/${edit_id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated_data),
    });

    document.getElementById("editModal").style.display = "none";
    Load_products();
});

document.addEventListener("DOMContentLoaded", Load_products);
