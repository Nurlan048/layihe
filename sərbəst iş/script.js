const form = document.querySelector('.contact-form form');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const adSoyad = form.querySelector('input[placeholder="Ad Soyad *"]').value;
        if (adSoyad.trim() !== "") {
            alert(`Hörmətli ${adSoyad}, mesajınız uğurla göndərildi! Tezlkliklə sizinlə əlaqə saxlanılacaq.`);
            form.reset(); 
        }
    });
}const cvButton = document.querySelector('.kafedra .gonder');

if (cvButton) {
    cvButton.addEventListener('click', function() {
        // Kliklənəndə ekrana çıxacaq mesaj
        alert("CV göndərmək üçün lütfən CV faylınızı 'cybersecurity@aztu.edu.az' ünvanına göndərin və ya aşağıdakı Əlaqə formasından bizə yazın.");
    });
}