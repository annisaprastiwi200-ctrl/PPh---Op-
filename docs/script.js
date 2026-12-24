function hitung() {
  const bruto = Number(document.getElementById("bruto").value);
  const ptkp = Number(document.getElementById("status").value);
  const biayaJabatan = Math.min(bruto * 0.05, 6000000);
  let pkp = Math.max(0, bruto - biayaJabatan - ptkp);
  pkp = Math.floor(pkp / 1000) * 1000;

  const lapis = [[60000000, 0.05], [250000000, 0.15],
    [500000000, 0.25], [5000000000, 0.30], [Infinity, 0.35]];
  let pajak = 0, bawah = 0;
  for (const [atas, tarif] of lapis) {
    if (pkp > bawah) pajak += (Math.min(pkp, atas) - bawah) * tarif;
    bawah = atas;
  }

  document.getElementById("hasil").textContent =
    "PPh setahun: Rp" + Math.round(pajak).toLocaleString("id-ID");
}
