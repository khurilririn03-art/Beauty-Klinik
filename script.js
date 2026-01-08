const form = document.getElementById("bookingForm");
const tabel = document.getElementById("dataBooking");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

tampilkanData();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const hp = document.getElementById("hp").value;
    const treatment = document.getElementById("treatment").value;
    const tanggal = document.getElementById("tanggal").value;

    const data = {
        nama,
        hp,
        treatment,
        tanggal
    };

    bookings.push(data);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    form.reset();
    tampilkanData();
    alert("Booking berhasil!");
});

function tampilkanData(){
    tabel.innerHTML = "";

    bookings.forEach((b, index) => {
        tabel.innerHTML += `
        <tr>
            <td>${b.nama}</td>
            <td>${b.hp}</td>
            <td>${b.treatment}</td>
            <td>${b.tanggal}</td>
        </tr>
        `;
    });
}