import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// FUNCTION INPUT
function tanya(pertanyaan: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(pertanyaan, resolve);
    });
}

// TIPE DATA PRODUK
interface Produk {
    namaProduk: string;
    jenisProduk: string;
    harga: number;
}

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

// FUNCTION 2: MENGHITUNG TOTAL
function hitungTotal(harga: number, jumlah: number): number {
    return harga * jumlah;
}

// FUNCTION 3: MENGHITUNG LAPORAN
function hitungLaporan(
    jenis: string,
    tanggal: string,
    bulan: number,
    tahun: number
): number {
    let hasil = 0;

    for (const data of dataPenjualan) {
        const tanggalData = new Date(data.tanggal + "T00:00:00");

        if (jenis === "HARIAN" && data.tanggal === tanggal) {
            hasil += data.total;
        } else if (
            jenis === "BULANAN" &&
            tanggalData.getMonth() + 1 === bulan &&
            tanggalData.getFullYear() === tahun
        ) {
            hasil += data.total;
        }
    }

    return hasil;
}

// PROSEDUR 1: CATAT TRANSAKSI
async function catatTransaksi(): Promise<void> {
    console.log("\n=== DAFTAR PRODUK ===");

    for (const produk of daftarProduk) {
        console.log(
            `${produk.namaProduk} | ${produk.jenisProduk} | Rp${produk.harga}`
        );
    }

    const namaProduk = (await tanya("\nMasukkan nama produk: ")).trim();
    const produk = cariProduk(namaProduk);

    if (produk === null) {
        console.log("Produk tidak ditemukan!");
        return;
    }

    const jumlah = Number(await tanya("Masukkan jumlah terjual: "));

    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        console.log("Jumlah harus lebih dari 0!");
        return;
    }

    const total = hitungTotal(produk.harga, jumlah);

    console.log("\n=== DATA PENJUALAN ===");
    console.log("Nama Produk:", produk.namaProduk);
    console.log("Jenis Produk:", produk.jenisProduk);
    console.log("Harga Produk: Rp" + produk.harga);
    console.log("Jumlah Terjual:", jumlah);
    console.log("Total Penjualan: Rp" + total);

    const konfirmasi = (
        await tanya("Simpan data? (Ya/Tidak): ")
    ).trim().toLowerCase();

    if (konfirmasi === "ya") {
        const tanggal = new Date().toLocaleDateString("en-CA");

        dataPenjualan.push({
            tanggal: tanggal,
            namaProduk: produk.namaProduk,
            jenisProduk: produk.jenisProduk,
            jumlah: jumlah,
            total: total
        });

        console.log("Data penjualan berhasil dicatat!");
    } else {
        console.log("Pencatatan dibatalkan.");
    }
}

// PROSEDUR 2: RIWAYAT PENJUALAN
function tampilRiwayat(): void {
    console.log("\n=== RIWAYAT PENJUALAN ===");

    if (dataPenjualan.length === 0) {
        console.log("Belum ada data penjualan.");
        return;
    }

    for (const data of dataPenjualan) {
        console.log("--------------------------------");
        console.log("Tanggal:", data.tanggal);
        console.log("Nama Produk:", data.namaProduk);
        console.log("Jenis Produk:", data.jenisProduk);
        console.log("Jumlah Terjual:", data.jumlah);
        console.log("Total Penjualan: Rp" + data.total);
    }
}

// PROSEDUR 3: LAPORAN PENJUALAN
async function lihatLaporan(): Promise<void> {
    console.log("\n=== LAPORAN PENJUALAN ===");
    console.log("1. Laporan Harian");
    console.log("2. Laporan Bulanan");

    const pilihan = (await tanya("Pilih laporan: ")).trim();
    let hasilLaporan = 0;

    if (pilihan === "1") {
        const tanggal = (await tanya("Masukkan tanggal (YYYY-MM-DD): ")).trim();
        const tanggalValid = new Date(tanggal + "T00:00:00");

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(tanggal) ||
            isNaN(tanggalValid.getTime()) ||
            tanggalValid.toISOString().slice(0, 10) !== tanggal
        ) {
            console.log("Tanggal tidak valid!");
            return;
        }

        hasilLaporan = hitungLaporan("HARIAN", tanggal, 0, 0);

    } else if (pilihan === "2") {
        const bulan = Number(await tanya("Masukkan bulan (1-12): "));
        const tahun = Number(await tanya("Masukkan tahun: "));

        if (
            !Number.isInteger(bulan) ||
            bulan < 1 ||
            bulan > 12 ||
            !Number.isInteger(tahun) ||
            tahun <= 0
        ) {
            console.log("Bulan atau tahun tidak valid!");
            return;
        }

        hasilLaporan = hitungLaporan("BULANAN", "", bulan, tahun);

    } else {
        console.log("Pilihan laporan tidak valid!");
        return;
    }

    console.log("\nTotal Penjualan: Rp" + hasilLaporan);
}

// PROGRAM UTAMA
async function main(): Promise<void> {
    let pilihMenu = "";

    do {
        console.log("\n==================================");
        console.log(" SISTEM PENCATATAN PENJUALAN BUAH");
        console.log("==================================");
        console.log("1. Catat Transaksi Penjualan");
        console.log("2. Riwayat Penjualan");
        console.log("3. Laporan Penjualan");
        console.log("0. Keluar");
        console.log("==================================");

        pilihMenu = (await tanya("Pilih menu (0-3): ")).trim();

        switch (pilihMenu) {
            case "1":
                await catatTransaksi();
                break;

            case "2":
                tampilRiwayat();
                break;

            case "3":
                await lihatLaporan();
                break;

            case "0":
                console.log("Program selesai. Terima kasih!");
                break;

            default:
                console.log("Menu tidak valid! Pilih angka 0 sampai 3.");
                break;
        }

    } while (pilihMenu !== "0");
    rl.close();
}

main();
