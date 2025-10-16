const nama = 'paijo'
const alamat = 'surakarta'

const angka1 = 2
const angka2 = 3
const hasil = angka1 + angka2
const array = ['satu', 'dua', 'tiga']

let firstName = 'bagas'
let address = 'sukoharjo'
let old = '12'
const human = {
    firstName: firstName,
    address: address,
    old: old,
}

document.getElementById('hasil').innerHTML = hasil
document.getElementById('nama').innerHTML = nama
document.getElementById('alamat').innerHTML = alamat
document.getElementById('array').innerHTML = array[0]
document.getElementById('object').innerHTML = `Perkenalkan nama saya ${human.firstName}, alamat saya di ${human.address}, dan saya berumur ${human.old}`