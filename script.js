document.addEventListener("DOMContentLoaded", function () {
    const formReservasi = document.getElementById("formReservasi");

    if (formReservasi) {
        formReservasi.addEventListener("submit", function (e) {
            e.preventDefault(); // Mencegah reload halaman saat submit

            // Mengambil data input pengguna
            const nama = document.getElementById("namaLengkap").value;
            const produk = document.getElementById("pilihanProduk").value;
            const ukuran = document.getElementById("ukuranBaju").value;

            // Menampilkan notifikasi sukses sederhana
            alert(`Terima kasih ${nama}!\nReservasi untuk "${produk}" dengan ukuran (${ukuran}) berhasil disimpan. Kami akan menghubungi Anda melalui WhatsApp.`);

            // Menutup pop-up modal secara otomatis setelah submit sukses
            const modalElement = document.getElementById('modalReservasi');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();

            // Reset formulir isi ulang kosong
            formReservasi.reset();
        });
    }
});