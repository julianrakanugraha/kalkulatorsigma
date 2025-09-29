function hitung(operator) {
  // Ambil nilai dari input
  let angka1 = parseFloat(document.getElementById("angka1").value);
  let angka2 = parseFloat(document.getElementById("angka2").value);
  let hasil = 0;

  // Jika input kosong, default ke 0
  if (isNaN(angka1)) angka1 = 0;
  if (isNaN(angka2)) angka2 = 0;

  // Hitung sesuai operator
  if (operator === "+") {
    hasil = angka1 + angka2;
  } else if (operator === "-") {
    hasil = angka1 - angka2;
  } else if (operator === "*") {
    hasil = angka1 * angka2;
  } else if (operator === "/") {
    if (angka2 === 0) {
        document.getElementById("hasil").innerText = "Error: Pembagian dengan nol!";
        return;
    }
    
    hasil = angka1 / angka2;
  }

  // Tampilkan hasil
  document.getElementById("hasil").textContent = hasil;
}
