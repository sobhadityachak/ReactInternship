const form = document.getElementById('dataForm');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const formData = new FormData(form);

    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        age: formData.get('age'),
        phone: formData.get('phone')
    }

    console.log('Form Data:', data);
})
