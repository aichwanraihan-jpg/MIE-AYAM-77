function simpanData() {
    let nama = document.getElementById("nama").value.trim();
    let kelas = document.getElementById("kelas").value.trim();
    let mapel = document.getElementById("mapel").value;
    let nilaiInput = document.getElementById("nilai").value.trim();
    let nilai = Number(nilaiInput);

    if (nama === "" || kelas === "" || mapel === "" || nilaiInput === "") {
        alert("Semua data harus diisi!");
        return;
    }

    if (!Number.isFinite(nilai) || nilai < 0 || nilai > 100) {
        alert("Nilai harus berada di antara 0 sampai 100!");
        return;
    }

    let predikat;

    if (nilai >= 90) {
        predikat = "A";
    } else if (nilai >= 80) {
        predikat = "B";
    } else if (nilai >= 70) {
        predikat = "C";
    } else {
        predikat = "D";
    }

    let hasil = document.getElementById("hasil");
    hasil.innerHTML = "";

    let data = [
        "Nama: " + nama,
        "Kelas: " + kelas,
        "Mata Pelajaran: " + mapel,
        "Nilai: " + nilai,
        "Predikat: " + predikat
    ];

    data.forEach(function (item) {
        let li = document.createElement("li");
        li.textContent = item;
        hasil.appendChild(li);
    });
}

document.getElementById("btnSimpan").addEventListener("click", simpanData);