
/* =========================
   WEDDING COUNTDOWN
========================= */

// Ubah tanggal sesuai tanggal pernikahan
const weddingDate = new Date("June 20, 2027 08:00:00").getTime();

const countdown = setInterval(function () {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        clearInterval(countdown);

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}, 1000);


/* =========================
   RSVP FORM
========================= */

document.getElementById("rsvpForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("guestName").value;
    const attendance = document.getElementById("attendance").value;
    const message = document.getElementById("message").value;

    alert(
        "Terima kasih atas konfirmasi Anda!\n\n" +
        "Nama: " + name + "\n" +
        "Kehadiran: " + attendance + "\n" +
        "Ucapan: " + message
    );

    this.reset();

});
