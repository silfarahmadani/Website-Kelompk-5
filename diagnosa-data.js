// Data diagnosa sederhana (opsi 1)
// Setiap objek: id, nama, keywords[], penyebab, penanggulangan[]
const DIAGNOSA_KASUS = [
    {
        id: 1,
        nama: 'Daun menguning (klorosis)',
        keywords: ['kuning', 'menguning', 'klorosis'],
        penyebab: 'Kekurangan hara (N, Fe, Mg), akar rusak, atau infeksi virus',
        penanggulangan: [
            'Beri pupuk sesuai kebutuhan (NPK/mikro)',
            'Perbaiki pH tanah',
            'Gunakan pupuk daun (mikro nutrisi)',
            'Cegah genangan air'
        ]
    },
    {
        id: 2,
        nama: 'Bercak daun (cokelat, hitam, kuning)',
        keywords: ['bercak', 'bercak daun', 'cokelat', 'hitam', 'bercaknya'],
        penyebab: 'Jamur atau bakteri (misal: Cercospora, Colletotrichum)',
        penanggulangan: [
            'Pangkas & musnahkan daun terserang',
            'Semprot fungisida/bakterisida sesuai dosis',
            'Jaga sirkulasi udara & jarak tanam'
        ]
    },
    {
        id: 3,
        nama: 'Daun layu dan rontok',
        keywords: ['layu', 'layu fusarium', 'rontok', 'layu bakteri'],
        penyebab: 'Layu fusarium, layu bakteri, atau akar rusak',
        penanggulangan: [
            'Cabut tanaman parah',
            'Gunakan agen hayati (Trichoderma)',
            'Lakukan rotasi tanaman',
            'Sterilisasi alat'
        ]
    },
    {
        id: 4,
        nama: 'Batang membusuk/menghitam',
        keywords: ['batang membusuk', 'batang menghitam', 'membusuk', 'menghitam'],
        penyebab: 'Busuk batang oleh jamur (misal Ganoderma pada sawit)',
        penanggulangan: [
            'Bersihkan bagian busuk',
            'Oles fungisida pasta',
            'Tingkatkan drainase',
            'Gunakan bibit tahan penyakit'
        ]
    },
    {
        id: 5,
        nama: 'Akar membusuk',
        keywords: ['akar busuk', 'akar membusuk', 'busuk akar'],
        penyebab: 'Jamur tanah (Pythium, Rhizoctonia)',
        penanggulangan: [
            'Tambah bahan organik & agen hayati',
            'Perbaiki irigasi',
            'Gunakan fungisida tanah bila perlu'
        ]
    },
    {
        id: 6,
        nama: 'Tanaman kerdil/pertumbuhan abnormal',
        keywords: ['kerdil', 'pertumbuhan abnormal', 'pertumbuhan terhambat'],
        penyebab: 'Virus atau defisiensi hara',
        penanggulangan: [
            'Gunakan bibit sehat',
            'Kendalikan serangga vektor (kutu, thrips)',
            'Tambah nutrisi lengkap'
        ]
    },
    {
        id: 7,
        nama: 'Buah membusuk/gugur',
        keywords: ['buah membusuk', 'buah gugur', 'membusuk'],
        penyebab: 'Phytophthora, jamur & hama',
        penanggulangan: [
            'Buang buah sakit',
            'Semprot fungisida',
            'Bersihkan kebun & kurangi kelembaban'
        ]
    },
    {
        id: 8,
        nama: 'Serbuk putih/hitam di daun (jamur)',
        keywords: ['serbuk putih', 'embun tepung', 'jelaga', 'serbuk hitam'],
        penyebab: 'Embun tepung / jelaga',
        penanggulangan: [
            'Semprot fungisida (sulfur/tembaga)',
            'Bersihkan gulma',
            'Kendalikan hama penghasil madu'
        ]
    },
    {
        id: 9,
        nama: 'Keluar lendir dari batang/buah',
        keywords: ['lendir', 'keluar lendir', 'lendir batang'],
        penyebab: 'Infeksi bakteri',
        penanggulangan: [
            'Potong bagian terserang',
            'Oles antiseptik tanaman',
            'Sterilisasi alat'
        ]
    },
    {
        id: 10,
        nama: 'Tanaman mati mendadak',
        keywords: ['mati mendadak', 'mati mendadaknya', 'mati mendadak'],
        penyebab: 'Serangan jamur berat atau keracunan tanah',
        penanggulangan: [
            'Cabut & musnahkan',
            'Karantina lokasi',
            'Perbaiki tanah dengan kapur & kompos'
        ]
    }
];
