const name = document.getElementById('name');
const email = document.getElementById('email');
const message = document.getElementById('message');
const form = document.getElementById('form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    let isValid = true;
    
    // Удаляем старые сообщения об ошибках
    const existingErrors = document.querySelectorAll('.error-text');
    existingErrors.forEach(error => error.remove());
    
    const errorForm = (errorMessage, input) => {
        let errorEl = document.createElement('div');
        errorEl.className = 'error-text';
        errorEl.textContent = errorMessage;
        errorEl.style.color = 'red';
        
        //  контейнер поля
        const parent = input.closest('.input-group');
        if (parent) {
            parent.appendChild(errorEl);
        } else {
            input.insertAdjacentElement('afterend', errorEl);
        }
        
        isValid = false;
    }
    
    // имя
    if(!name.value.trim()) {
        errorForm('Введите имя', name);
    }
    
    // email
    const emailRegex = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    if(!emailRegex.test(email.value.trim())) {
        errorForm('Введите корректный email', email);
    }
    
    // сообщение 
    if(!message.value.trim()) {
        errorForm('Введите сообщение', message);
    }
    
    if(isValid){
        alert('Форма успешно отправлена');
        form.reset();
    }
});