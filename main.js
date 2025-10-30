document.querySelector("#search").addEventListener("click", function () {
    document.querySelector("#seatTable").style.display = "block";
});


const seats = document.querySelectorAll("[name=seat]");

for (const seat of seats) {
    seat.addEventListener("click", updatePrice);
}

function updatePrice() {
    let seatCount = 0;
    for (const seat of seats) {
        if (seat.checked) {
            seatCount++;
        }
    }
    document.querySelector("#price").textContent = "Total price: " + seatCount * 62 + "$";
}

let tickets = [
    {
        direction: "Odesa-Lviv",
        date: "24.07.2018",
        seat: "1"
    },
    {
        direction: "Odesa-Lviv",
        date: "24.07.2018",
        seat: "2"
    }
];

let ticketPos = 2;
let tablePos = 0;

function fillTable(pos) {
    for (let i = pos; i < tickets.length; i++) {
        const ticket = tickets[i];
        let template = document.querySelector("#template").innerHTML;
        let output = document.querySelector("#ticketsTable");
        let rendered = Mustache.render(template, ticket);
        output.insertAdjacentHTML("beforeend", rendered);
        tablePos++;
    }
}

fillTable(tablePos);

document.querySelector("#book").addEventListener("click", function () {
    let j = ticketPos;
    const dir = document.querySelector("#direction").value;
    const dat = document.querySelector("#date").value
    for (let i = 0; i < seats.length; i++) {
        if (seats[i].checked) {
            tickets[j] = {
                direction: dir,
                date: dat,
                seat: seats[i].value
            };
            ticketPos++;
            j++;
        }
    }
    fillTable(tablePos);
});