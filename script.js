/* ==== DIAGNOSA ==== */
function diagnosa() {
    const gejala = document.getElementById("gejalaInput").value.toLowerCase();
    let hasil = [];

    if (gejala.includes("kuning")) hasil.push("Kekurangan nitrogen");
    if (gejala.includes("bercak")) hasil.push("Antraknosa");
    if (gejala.includes("layu")) hasil.push("Layu Fusarium");
    if (gejala.includes("akar")) hasil.push("Busuk akar");
    if (gejala.includes("kering")) hasil.push("Kekurangan air");
    if (gejala.includes("hama")) hasil.push("Serangan hama — ulat / kutu daun");

    if (hasil.length === 0) {
        hasil = ["Tidak ada diagnosa spesifik. Coba masukkan gejala lebih jelas."];
    }

    document.getElementById("hasilDiagnosa").innerHTML = hasil.join("<br>• ");

    return hasil.join(", ");
}

/* ==== SIMPAN KE LOCAL STORAGE ==== */
function simpanHasil() {
    const hasil = diagnosa();

    const riwayat = JSON.parse(localStorage.getItem("riwayatDiagnosa")) || [];

    riwayat.push({
        waktu: new Date().toLocaleString(),
        hasil: hasil
    });

    localStorage.setItem("riwayatDiagnosa", JSON.stringify(riwayat));
    tampilkanRiwayat();

    alert("Hasil diagnosa disimpan!");
}

/* ==== TAMPILKAN RIWAYAT ==== */
function tampilkanRiwayat() {
    const riwayat = JSON.parse(localStorage.getItem("riwayatDiagnosa")) || [];
    const list = document.getElementById("riwayatList");

    list.innerHTML = "";

    riwayat.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${item.waktu}</strong><br>${item.hasil}`;
        list.appendChild(li);
    });
}

/* ==== LOAD RIWAYAT SAAT AWAL ==== */
document.addEventListener("DOMContentLoaded", tampilkanRiwayat);
