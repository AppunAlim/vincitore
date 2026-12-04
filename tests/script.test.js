// Menyiapkan elemen HTML tiruan untuk pengujian
document.body.innerHTML = `
  <div id="api-loading"></div>
  <div id="api-success"></div>
  <div id="api-error"></div>
  <button id="api-retry"></button>
  <div id="api-list"></div>
`;

// Mencegah pengujian mengakses API sungguhan
global.fetch = jest.fn().mockResolvedValue({
  ok: true,
  json: async () => [],
});

const { formatRupiah, filterByLevel } = require("../js/script");

describe("formatRupiah", () => {
  test("mengubah angka menjadi format Rupiah", () => {
    expect(formatRupiah(150000)).toBe("Rp150.000");
  });

  test("mengubah angka kecil menjadi format Rupiah", () => {
    expect(formatRupiah(5000)).toBe("Rp5.000");
  });

  test("mengubah angka nol menjadi format Rupiah", () => {
  expect(formatRupiah(0)).toBe("Rp0");
});
});

describe("filterByLevel", () => {
  const dataKursus = [
    { nama: "Bahasa Inggris", level: "Pemula" },
    { nama: "Bahasa Jepang", level: "Lanjutan" },
    { nama: "Bahasa Arab", level: "Pemula" },
  ];

  test("menampilkan semua kursus jika level semua dipilih", () => {
    expect(filterByLevel(dataKursus, "semua")).toHaveLength(3);
  });

  test("menampilkan kursus sesuai level yang dipilih", () => {
    const hasil = filterByLevel(dataKursus, "Pemula");

    expect(hasil).toHaveLength(2);
    expect(hasil.every((kursus) => kursus.level === "Pemula")).toBe(true);
  });

  test("menghasilkan daftar kosong jika level tidak ditemukan", () => {
    expect(filterByLevel(dataKursus, "Menengah")).toHaveLength(0);
  });
});
