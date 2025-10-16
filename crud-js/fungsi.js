const dataBarang = [
    "Buku Tulis", "Pensil", "Spidol"
];

function showBarang() {
    const listBarang = document.getElementById("list-barang");

    // clear list barang 
    listBarang.innerHTML = "";

    // cetak semua barang
    for (let i = 0; i < dataBarang.length; i++) {
        const btnEdit = `<a href='#' onclick='editBarang(${i})'>Edit</a>`;
        const btnHapus = `<a href='#' onclick=deleteBanrang(${i})'>Hapus</a>`;

        listBarang.innerHTML += `<li>${dataBarang[i]} [${btnEdit} | ${btnHapus}]</li>`;
    }
}

function addBarang() {
    const input = document.querySelector("input[name=barang]");
    dataBarang.push(input.value);
    showBarang();
    console.log(input.value)
    console.log(dataBarang)
}

function editBarang(id) {
    const newBarang = prompt("Nama baru", dataBarang[id]);
    dataBarang[id] = newBarang;
    showBarang();
}

function deleteBanrang(id) {
    dataBarang.splice(id, 1);
    showBarang();
}

showBarang();