// script.js

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Ambil Elemen Display dan Tombol
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn-calc');

    // 2. Fungsi Dasar Operasi
    function clearDisplay() {
        display.value = '';
    }

    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    function appendToDisplay(value) {
        // Jika display menampilkan 'Error' atau 'Kosong', reset sebelum input baru.
        if (display.value === 'Error' || display.value === 'Kosong') {
             display.value = '';
        }
        display.value += value;
    }

    function calculateResult() {
        if (display.value === '') {
            display.value = 'Kosong';
            setTimeout(clearDisplay, 1000);
            return;
        }

        try {
            // Evaluasi ekspresi, ganti % dengan /100
            let expression = display.value.replace(/%/g, '/100');
            let result = eval(expression); 
            
            if (isFinite(result)) {
                display.value = result;
            } else {
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            display.value = 'Error';
            setTimeout(clearDisplay, 1000);
        }
    }


    // 3. Setup Event Listener pada Semua Tombol
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            switch(value) {
                case 'C':
                    clearDisplay();
                    break;
                case 'DEL':
                    deleteLastChar();
                    break;
                case '=':
                    calculateResult();
                    break;
                default:
                    // Logika untuk memastikan input baru setelah perhitungan sukses/error
                    if (display.value === 'Error' || display.value === 'Kosong') {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });
});