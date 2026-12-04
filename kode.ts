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
