var arr = [

    { name: "H", img: "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=1966&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", status: "Strangers" },
    { name: "S", img: "https://images.unsplash.com/photo-1568739253582-afa48fbcea47?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", status: "Strangers" },
    { name: "P", img: "https://images.unsplash.com/photo-1540316264016-aeb7538f4d6f?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", status: "Strangers" }
]

function cards() {
    var clutter = "";

    arr.forEach(function (val, index) {
        clutter += `  <div id="card">
            <div id="img">
            <img src = "${val.img}">
            </div>
            <h2>${val.name}</h2>
            <h3 id="${val.status}">${val.status}</h3>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id, quasi animi! i</p>
                <button class=${val.status === "Strangers" ? "blue" : "red" } id="${index}">${val.status === "Strangers"? "Add Friend" : "Remove Friend" }</button>
        </div>`
    })

    document.querySelector("#main").innerHTML = clutter;
}

cards();

document.querySelector("#main")
    .addEventListener("click", function (details) {
        arr[details.target.id].status = "Friends" ;
        cards()
    })