function loadAvatar() {
    const avatarImg = document.getElementById('avatarImage');
    if (!avatarImg) {
        console.log('Avatar image not found');
        return;
    }

    console.log('Loading avatar from server...');
    fetch('/get_avatar')
        .then(response => {
            console.log('Response status:', response.status);
            return response.json();
        })
        .then(data => {
            console.log('Server response:', data);
            if (data.success && data.avatar) {
                avatarImg.src = data.avatar;
            } else {
                console.error('Failed to load avatar:', data.message);
            }
        })
        .catch(err => {
            console.error('Error loading avatar:', err);
        });
}

function setupAvatarUpload() {
    const avatarInput = document.getElementById('avatarInput');
    const avatarImg = document.getElementById('avatarImage');

    if (!avatarInput || !avatarImg) {
        console.log('Avatar input or image not found');
        return;
    }

    avatarInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;

        console.log('File selected:', file.name, file.size);

        if (file.size > 5 * 1024 * 1024) {
            alert('❌ Файл слишком большой! Максимум 5MB');
            this.value = '';
            return;
        }

        if (!file.type.startsWith('image/')) {
            alert('❌ Пожалуйста, загрузите изображение!');
            this.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            const base64 = event.target.result;
            console.log('File loaded, base64 length:', base64.length);

            avatarImg.src = base64;

            // Отправляем данные как JSON
            fetch('/update_avatar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ avatar: base64 })
            })
            .then(response => response.json())
            .then(data => {
                console.log('Server response:', data);
                if (data.success) {
                    alert('✅ Аватар обновлён!');
                } else {
                    alert('❌ Ошибка: ' + data.message);
                    loadAvatar();
                }
            })
            .catch(err => {
                console.error('Error:', err);
                alert('❌ Ошибка при сохранении аватара');
                loadAvatar();
            });
        };
        reader.readAsDataURL(file);
        this.value = '';
    });
}

(function() {
    function applyTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            const toggle = document.getElementById('themeToggle');
            if (toggle) toggle.textContent = '☀️';
        } else {
            document.body.classList.remove('light-theme');
            const toggle = document.getElementById('themeToggle');
            if (toggle) toggle.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    }

    document.addEventListener('DOMContentLoaded', function() {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        applyTheme(savedTheme);

        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', function(e) {
                e.preventDefault();
                const isLight = document.body.classList.contains('light-theme');
                applyTheme(isLight ? 'dark' : 'light');
            });
        }
    });
})();


document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded');
    loadAvatar();
    setupAvatarUpload();
});