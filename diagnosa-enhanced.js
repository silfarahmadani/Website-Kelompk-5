(function(){
    // Diagnosa enhanced: gunakan DIAGNOSA_KASUS dari diagnosa-data.js

    function findMatches(text) {
        const t = (text || '').toLowerCase();
        const matches = [];
        DIAGNOSA_KASUS.forEach(kasus => {
            for (let kw of kasus.keywords) {
                if (t.includes(kw)) { matches.push(kasus); break; }
            }
        });
        return matches;
    }

    function renderKasusList(kasusList) {
        if (!kasusList || kasusList.length === 0) return '<em>Tidak ada diagnosa spesifik. Coba masukkan gejala lebih jelas.</em>';
        let html = '';
        kasusList.forEach(k => {
            html += `<div class="hasil-kartu">`;
            html += `<h3>${k.nama}</h3>`;
            html += `<p><strong>Penyebab:</strong> ${k.penyebab}</p>`;
            if (k.penanggulangan && k.penanggulangan.length) {
                html += '<p><strong>Penanggulangan:</strong></p><ul>';
                k.penanggulangan.forEach(p => { html += `<li>${p}</li>`; });
                html += '</ul>';
            }
            html += `</div>`;
        });
        return html;
    }

    function diagnosaTerperinci(inputText) {
        const matches = findMatches(inputText);
        const html = renderKasusList(matches);
        const summary = matches.length ? matches.map(m => m.nama).join(', ') : '';
        return { html, summary, matches };
    }

    // Pasang wrapper ke fungsi global `diagnosa` setelah halaman ter-load
    document.addEventListener('DOMContentLoaded', function(){
        const hasilBox = document.getElementById('hasilDiagnosa');

        // backup original if exists
        const orig = (typeof window.diagnosa === 'function') ? window.diagnosa : null;

        window.diagnosa = function() {
            const gejalaInput = document.getElementById('gejalaInput');
            const text = gejalaInput ? gejalaInput.value : '';

            const det = diagnosaTerperinci(text);

            if (hasilBox) {
                // tambahkan minimal styling wrapper
                hasilBox.innerHTML = det.html;
            }

            // jika tidak ada match, gunakan fallback original untuk menghasilkan short string
            if (!det.summary && orig) {
                try {
                    return orig();
                } catch (e) {
                    return '';
                }
            }

            return det.summary || '';
        };

        // expose helper
        window.diagnosaTerperinci = diagnosaTerperinci;

    });

})();
