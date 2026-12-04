// TIPE DATA PENJUALAN
interface Penjualan {
    tanggal: string;
    namaProduk: string;
    jenisProduk: string;
    jumlah: number;
    total: number;
}

// DAFTAR PRODUK
const daftarProduk: Produk[] = [
    { namaProduk: "1", jenisProduk: "Buah potong", harga: 2000 },
    { namaProduk: "2", jenisProduk: " Petis Buah", harga: 10000 }
];

// ARRAY PENJUALAN
const dataPenjualan: Penjualan[] = [];

// FUNCTION 1: MENCARI PRODUK
function cariProduk(nama: string): Produk | null {
    for (const produk of daftarProduk) {
        if (produk.namaProduk.toLowerCase() === nama.toLowerCase()) {
            return produk;
        }
    }
    return null;
}