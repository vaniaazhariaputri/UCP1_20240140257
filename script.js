// Array untuk menyimpan data anggota
let members = [];

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("memberForm");
  const result = document.getElementById("result");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // mencegah reload halaman

    // Ambil data dari input
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const interest = document.getElementById("interest").value;

    // Simpan ke array
    members.push({ name, email, interest });

    // Tampilkan hasil di bawah form
    result.innerHTML = `
      <div class="alert alert-success mt-3">
        Data berhasil ditambahkan:<br>
        <strong>Nama:</strong> ${name}<br>
        <strong>Email:</strong> ${email}<br>
        <strong>Bidang Minat:</strong> ${interest}
      </div>
    `;

    // Reset form
    form.reset();
  });
});

