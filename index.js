const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let daftarBuku = [];

function tambahBuku(judul, penulis) {
  const buku = {
    id: daftarBuku.length + 1,
    judul: judul,
    penulis: penulis
  };
  daftarBuku.push(buku);
  console.log(`\nBuku "${judul}" berhasil ditambahkan.`);
}

function tampilkanBuku() {
  console.log("\n===== DAFTAR BUKU =====");
  if (daftarBuku.length === 0) {
    console.log("Belum ada buku dalam daftar.");
  } else {
    daftarBuku.forEach((buku) => {
      console.log(`${buku.id}. ${buku.judul} - ${buku.penulis}`);
    });
  }
  console.log("=======================");
}

function ambilDataBuku() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data berhasil dimuat dari server.");
    }, 1500);
  });
}

async function main() {
  console.log("===== APLIKASI MANAJEMEN BUKU =====");

  const pesan = await ambilDataBuku();
  console.log(pesan);

  rl.question("\nMasukkan judul buku: ", (judul) => {
    rl.question("Masukkan nama penulis: ", (penulis) => {
      tambahBuku(judul, penulis);
      tampilkanBuku();
      rl.close();
    });
  });
}

main();