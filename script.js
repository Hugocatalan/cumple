document.addEventListener('DOMContentLoaded', function() {
    createConfetti();
    
    document.getElementById('confirmBtn').addEventListener('click', function() {
        const btn = this;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Confirmando...';
        btn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check-circle"></i> ¡Confirmado!';
            btn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
            
            const message = document.createElement('div');
            message.className = 'success-message';
            message.innerHTML = '🎉 ¡Gracias por confirmar! ¡Nos vemos en la fiesta!';
            message.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: #4CAF50;
                color: white;
                padding: 15px 25px;
                border-radius: 50px;
                font-weight: 600;
                animation: slideIn 0.5s ease;
                z-index: 1000;
            `;
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.style.animation = 'slideOut 0.5s ease forwards';
                setTimeout(() => message.remove(), 500);
            }, 3000);
        }, 1500);
    });
    
    document.getElementById('addToCalendar').addEventListener('click', function(e) {
        e.preventDefault();
        
        const event = {
            title: 'Mi Fiesta de Cumpleaños',
            location: 'Tu Dirección Aquí',
            description: '¡Celebremos juntos mi cumpleaños!',
            startDate: '20260328T190000',
            endDate: '20260328T230000'
        };
        
        const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.startDate}/${event.endDate}&location=${encodeURIComponent(event.location)}&details=${encodeURIComponent(event.description)}`;
        
        window.open(googleCalendarUrl, '_blank');
    });
});

function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 3 + 's';
        piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        const shapes = ['50%', '0%', '30% 70% 70% 30% / 30% 30% 70% 70%'];
        piece.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];
        
        confettiContainer.appendChild(piece);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
`;
document.head.appendChild(style);
