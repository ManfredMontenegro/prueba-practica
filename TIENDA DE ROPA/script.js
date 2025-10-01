document.addEventListener('DOMContentLoaded', () => {

  const tabLinks = document.querySelectorAll('.tab-link');
  const tabSections = document.querySelectorAll('.tab-section');


  function switchTab(tabId) {
  
    tabLinks.forEach(link => link.classList.remove('active'));
    tabSections.forEach(section => section.classList.remove('active'));
    

    const activeLink = document.querySelector(`[data-tab="${tabId}"]`);
    const activeSection = document.getElementById(tabId);
    
    if (activeLink) activeLink.classList.add('active');
    if (activeSection) activeSection.classList.add('active');
    
    
    if (activeSection) {
      setTimeout(() => {
        activeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }

  tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  
  if (window.location.hash) {
    const tabId = window.location.hash.substring(1); 
    if (['inicio', 'productos', 'contacto'].includes(tabId)) {
      switchTab(tabId);
    }
  }

 
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const statusElement = document.getElementById('status');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    
    function validateForm() {
      let isValid = true;
      
      if (!nameInput.value.trim()) {
        nameError.textContent = 'El nombre es requerido';
        isValid = false;
      } else if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'El nombre debe tener al menos 2 caracteres';
        isValid = false;
      } else {
        nameError.textContent = '';
      }

    
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        emailError.textContent = 'El email es requerido';
        isValid = false;
      } else if (!emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Por favor ingresa un email válido';
        isValid = false;
      } else {
        emailError.textContent = '';
      }

    
      if (!messageInput.value.trim()) {
        messageError.textContent = 'El mensaje es requerido';
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
        isValid = false;
      } else {
        messageError.textContent = '';
      }

      return isValid;
    }

   
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validateForm()) return;

     
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Enviando...';
      submitButton.disabled = true;

      try {
        
        const response = await fetch('http://localhost:5000/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
          })
        });

        if (response.ok) {
        
          statusElement.textContent = '¡Mensaje enviado con éxito!';
          statusElement.className = 'status success';
          contactForm.reset();
        } else {
          throw new Error('Error en el servidor');
        }
      } catch (error) {
      
        statusElement.textContent = 'Error al enviar el mensaje. Intenta de nuevo.';
        statusElement.className = 'status error';
        console.error('Error:', error);
      } finally {
    
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
  
        setTimeout(() => {
          statusElement.textContent = '';
          statusElement.className = 'status';
        }, 5000);
      }
    });

  
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) {
        nameError.textContent = '';
      }
    });

    emailInput.addEventListener('input', () => {
      if (emailInput.value.trim()) {
        emailError.textContent = '';
      }
    });

    messageInput.addEventListener('input', () => {
      if (messageInput.value.trim()) {
        messageError.textContent = '';
      }
    });
  }


  const logo = document.getElementById('logo');
  if (logo) {
    logo.addEventListener('load', () => {
      logo.classList.add('loaded');
    });
    
 
    if (logo.complete) {
      logo.classList.add('loaded');
    }
  }


  document.addEventListener('click', (e) => {
    if (!e.target.closest('.tabs-nav') && !e.target.classList.contains('tab-link')) {
     
    }
  });


  const productImages = document.querySelectorAll('.product-img');
  productImages.forEach(img => {
    img.addEventListener('error', function() {
      this.src = 'https://via.placeholder.com/300x250/111/fff?text=Imagen+no+disponible';
      this.alt = 'Imagen no disponible';
    });
  });

  console.log('XTREET - Script cargado correctamente');
});