const nama = "Keyszen Jean Lasmana";
let usia = 25;
const hobi = "Futsal & Badminton";

let biodata = document.getElementById('biodata');
console.log(biodata);

function generateBiodata() {
    let generasi;

    if (usia >= 10 && usia <= 18) {
        generasi = "Generasi Remaja";
    } 
    else if (usia > 18 && usia < 30) {
        generasi = "Generasi Dewasa";
    } 
    else if (usia >= 30) {
        generasi = "Generai Tua";
    } 
    else if (usia >= 2 && usia < 10) {
        generasi = "Generasi Anak-Anak";
    } 
    else {
        generasi = "Baru Terbit Kah DEKK?";
    }

    return biodata.innerHTML = generasi;
}

console.log(`Nama Saya Adalah ${nama} dan Usia Saya ${usia} Tahun, Hobi Saya Adalah ${hobi}`);

generateBiodata();