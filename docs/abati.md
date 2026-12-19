# Ayam Geprek Abati

## Sebelum publikasi

- Ganti sembilan foto konsep di `public/abati/` dengan foto asli. Pertahankan transparansi untuk `geprek.webp` dan periksa kembali potongan pada layar kecil. Perbarui teks alternatif serta keterangan ilustrasi.
- Konfirmasikan wordmark dan ilustrasi ayam di `src/landing/brand.tsx`.
- Lengkapi `menu` di `src/landing/content/site.ts` dengan nama, deskripsi, kategori, foto, dan harga dalam rupiah. Menu pertama juga muncul sebagai sajian utama. Filter muncul saat ada lebih dari satu kategori.
- Perbarui FAQ, petunjuk pesan, dan kontak setelah jam buka, alamat dan kanal pemesanan disetujui. Saat ini `src/landing/order.tsx` hanya menyalin teks untuk satu jenis menu dan tidak mengirim pesanan.
- Tambahkan paket, pilihan sambal, level pedas, Maps, serta akun sosial hanya jika sudah dikonfirmasi.

## Arah visual

Energi 3, ritme 3, gerak 2. Merah cabai dan krem mengikuti brief kemasan retro. Barlow Condensed Black memberi ruang untuk judul dua baris, sementara DM Sans menjaga keterbacaan paragraf. Bingkai tipis menyatukan foto dan teks. Jeda antarbagian memisahkan foto jarak dekat, cerita dapur, dan daftar menu. Ikon tas menandai tindakan pemesanan dan ilustrasi cabai menghubungkan sajian dengan sambal. Gerak pembuka mengarahkan perhatian dari judul ke makanan. Galeri bisa digeser tanpa putar otomatis.

## Foto konsep

Ketiga permintaan berikut memakai ImageGen bawaan. Hasil diekspor ke WebP. Urutan potongan dimulai dari kiri atas, kanan atas, kiri bawah, lalu kanan bawah.

### geprek.webp

Commercial food photograph for a retro Indonesian fried chicken restaurant, for an isolated cutout on a landing page. Landscape 3:2. One full single serving of authentic Indonesian ayam geprek, shot from a high three quarter angle (about 45 degrees down). A rustic round shallow handwoven brown bamboo serving basket lined with fresh dark green banana leaf. Filling the front and center is a generous lightly smashed craggy golden crispy fried chicken thigh with an irregular heap of freshly crushed vivid red chunky sambal bawang spread across its middle, chili seeds visible, golden crispy batter exposed around the edges. Just behind chicken to the upper right sits a compact rounded mound of fluffy steamed white rice. Upper left a few overlapping fresh cucumber slices and some green lettuce. Very close, fills the whole image with just a small clear margin on all sides, whole basket rim visible. Authentic editorial studio food photography on transparent background, luminous natural side sunlight from top left, rich contrast, deep natural shadows, meticulous sharp crunchy textures and fresh colors. The chicken and red sambal are the focus. No writing, no logo, no other objects, no lemon, no scattered ingredients, no steam, no CGI.

### detail.webp, ulek.webp, sambal.webp, menu.webp

Create one high resolution 3:2 landscape photographic contact sheet for an Indonesian ayam geprek restaurant's editorial website, a precise TWO BY TWO grid with four DIFFERENT landscape images of equal size, absolutely edge-to-edge photographs meeting at center lines, NO gutters, NO borders, no text. Beautiful appetizing real food commercial photography, window daylight, tactile details, warm natural colors, bold deep reds and golds, light film grain. Top left photo: A dramatic close macro low angle close-up of golden crunchy battered fried chicken thigh topped with chunky freshly ground red sambal bawang, on a dark green banana leaf with a little mound of white rice softly blurred behind. Focus on craggy golden crunchy texture and crushed chili. Top right photo: documentary detail, a cook's hand holding a stone pestle crushing red chilis in a wide black stone cobek mortar on a worn wooden counter, red apron background, handsome lateral light, cropped to hand and mortar only. Bottom left photo: overhead macro of chunky bright red authentic Indonesian sambal bawang with seeds and glistening chili flesh in a dark volcanic stone cobek, a sliver of a worn metal spoon, tight crop. Bottom right photo: overhead flat lay of one round bamboo basket lined in green banana leaf with ayam geprek crispy fried chicken topped with red sambal, white rice, cucumber slices and lettuce, on a saturated matte chili red table with natural side shadows. Use realistic Indonesian portions. No logos, no typography, no graphics.

### renyah.webp, sendok.webp, cobek.webp, sajian.webp

A precise TWO BY TWO contact sheet (landscape 3:2 total) of four beautiful professional editorial photos for an Indonesian ayam geprek photo story, EXACTLY four equal sized landscape photographs meeting at center with NO gutters, edge to edge, no typography, no brands. Warm sunlight from side, realistic textures, natural deep shadows and rich vibrant colors. Top left photo: Very close-up texture photograph of a pile of craggy golden brown Indonesian crispy battered fried chicken, lots of crunchy detail, hot out of the fryer in metal strainer. Top right photo: Close documentary detail of a metal spoon scooping chunky bright red freshly ground sambal bawang out of a volcanic black stone cobek, green banana leaf background. Bottom left photo: Close up of a chicken thigh with golden crispy batter topped with crushed red sambal, in a dark stone mortar with the tip of a stone pestle pressing the chicken to smash it, Indonesian kitchen background softly blurred. Bottom right photo: From an angle above a traditional Indonesian woven brown bamboo basket on a red table, lined with dark green banana leaf, containing a craggy golden crispy smashed fried chicken thigh topped with bright red chunky crushed sambal, a little dome of white rice, cucumber circles and lettuce, crop tightly into the food. No text, no frames, no ornament.

## Pemeriksaan di Chrome

[Desktop 1440 piksel](desktop.jpg) dan [ponsel 390 piksel](mobile.jpg) direkam dari server produksi lokal.

- Lebar dokumen sesuai dengan lebar layar pada 320, 360, 390, 430, 600, 760, 768, 820, 910, 1024, 1150, 1280, 1440, 1600, dan 1920 piksel.
- Pada 390 dan 1440 piksel, 19 tautan navigasi dan tindakan membuka bagian yang dituju. Menu ponsel dapat ditutup dengan Escape.
- Keempat tombol Pesan Sekarang membuka dialog. Tombol tambah dan kurang mengubah jumlah porsi. Teks hasil salin memuat jumlah yang dipilih. Escape dan tombol tutup menutup dialog.
- Keempat pertanyaan dapat dibuka dan ditutup. Tombol maju, mundur, dan seret mouse menggeser galeri.
- Pengujian interaksi memakai preferensi gerak terbatas. Halaman juga dibuka dengan animasi aktif pada 390 piksel. Tidak ada galat konsol selama uji interaksi.
- Filter multi-kategori belum dapat diuji dengan katalog asli yang tersedia.
