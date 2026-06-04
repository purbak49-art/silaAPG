function formatTanggal(dateStr) {
  const bulan = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];

  const d = new Date(dateStr);

  return d.getDate() + " " + bulan[d.getMonth()] + " " + d.getFullYear();
}

function validasiForm() {
  const nama = document.getElementById("nama").value;
  const nim = document.getElementById("nim").value;
  const Prodi = document.getElementById("Prodi").value;
  const layanan = document.getElementById("layanan").value;
  const tanggal = document.getElementById("tanggal").value;

  if (
    nama === "" ||
    nim === "" ||
    Prodi === "" ||
    layanan === "" ||
    tanggal === ""
  ) {
    alert("❌ Semua field wajib diisi");
    return false;
  }

  if (nim.length !== 8 || isNaN(nim)) {
    alert("❌ NIM harus terdiri dari 8 digit angka!");
    return false;
  }

  alert(
    "✅ Pengajuan berhasil!\n\n" +
      "Nama: " +
      nama +
      "\n" +
      "NIM: " +
      nim +
      "\n" +
      "Prodi: " +
      Prodi +
      "\n" +
      "Layanan: " +
      layanan +
      "\n" +
      "Tanggal: " +
      formatTanggal(tanggal),
  );

  return false; // agar tidak submit
}
