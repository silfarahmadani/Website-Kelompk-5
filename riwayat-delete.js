(function(){
    // Tambahan: buat tombol hapus per-item dan modal konfirmasi.

    function augmentRiwayatItems() {
        const list = document.getElementById('riwayatList');
        if (!list) return;

        Array.from(list.children).forEach((li, idx) => {
            // jika tombol sudah ada, lewati
            if (li.querySelector('.btn-delete')) return;

            // pastikan posisi relatif untuk menempatkan tombol
            if (getComputedStyle(li).position === 'static') {
                li.style.position = 'relative';
            }

            const btn = document.createElement('button');
            btn.className = 'btn-delete';
            btn.setAttribute('type', 'button');
            btn.title = 'Hapus riwayat ini';
            btn.innerHTML = '🗑️';

            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                openConfirmModal(idx, li);
            });

            li.appendChild(btn);
        });
    }

    function openConfirmModal(index, li) {
        const modal = document.getElementById('confirmModal');
        if (!modal) return;
        modal.dataset.targetIndex = index;

        // update pesan dengan waktu jika tersedia
        const msg = modal.querySelector('.confirm-message');
        const waktuEl = li.querySelector('strong');
        const waktuText = waktuEl ? waktuEl.textContent : '';
        if (msg) msg.textContent = `Hapus riwayat diagnosa pada ${waktuText}? Tindakan ini tidak dapat dibatalkan.`;

        modal.style.display = 'flex';
    }

    function closeModal() {
        const modal = document.getElementById('confirmModal');
        if (!modal) return;
        modal.style.display = 'none';
        delete modal.dataset.targetIndex;
    }

    function confirmDelete() {
        const modal = document.getElementById('confirmModal');
        if (!modal) return closeModal();
        const idx = parseInt(modal.dataset.targetIndex, 10);
        const riwayat = JSON.parse(localStorage.getItem('riwayatDiagnosa')) || [];

        if (!isNaN(idx) && idx >= 0 && idx < riwayat.length) {
            riwayat.splice(idx, 1);
            localStorage.setItem('riwayatDiagnosa', JSON.stringify(riwayat));

            // panggil ulang tampilkanRiwayat jika ada
            if (typeof window.tampilkanRiwayat === 'function') {
                window.tampilkanRiwayat();
            } else {
                // fallback: bersihkan dan render ulang manually
                const list = document.getElementById('riwayatList');
                if (list) list.removeChild(list.children[idx]);
            }
        }

        closeModal();
    }

    // Bungkus fungsi tampilkanRiwayat yang sudah ada agar otomatis menambahkan tombol
    document.addEventListener('DOMContentLoaded', function(){
        if (typeof window.tampilkanRiwayat === 'function') {
            const orig = window.tampilkanRiwayat;
            window.tampilkanRiwayat = function() {
                orig();
                augmentRiwayatItems();
            };
        }

        // Hook tombol modal
        const cancel = document.getElementById('confirmCancel');
        const yes = document.getElementById('confirmYes');
        const modal = document.getElementById('confirmModal');

        if (cancel) cancel.addEventListener('click', closeModal);
        if (yes) yes.addEventListener('click', confirmDelete);
        if (modal) modal.addEventListener('click', function(e){ if (e.target === modal) closeModal(); });

        // augment awal (jika sudah ada riwayat yang ditampilkan)
        augmentRiwayatItems();

        // observe perubahan pada list agar tombol ditambahkan saat ada pembaruan dinamis
        const list = document.getElementById('riwayatList');
        if (list) {
            const mo = new MutationObserver(() => augmentRiwayatItems());
            mo.observe(list, { childList: true });
        }
    });

})();
