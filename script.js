// Database Sederhana di Memori Browser
let articles = JSON.parse(localStorage.getItem('my_db_articles')) || [];
let currentUser = localStorage.getItem('my_auth_user') || null;

// Fungsi Render Konten
function renderArticles(data) {
    const feed = document.getElementById('news-feed');
    feed.innerHTML = '';

    if (data.length === 0) {
        feed.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 50px; color: #888;">Belum ada artikel di kategori ini.</div>';
        return;
    }

    data.forEach(art => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span class="card-tag">${art.category}</span>
            <h3>${art.title}</h3>
            <p>${art.content.substring(0, 120)}...</p>
            <div class="meta">Oleh <strong>${art.author}</strong> • ${art.date}</div>
        `;
        feed.appendChild(card);
    });
}

// Navigasi & Filter Kategori Otomatis
function filterCategory(cat) {
    showPage('home');
    document.getElementById('section-title').innerText = `Kategori: ${cat}`;
    const filtered = articles.filter(a => a.category === cat);
    renderArticles(filtered);
    
    // Aktifkan visual kategori
    document.querySelectorAll('.categories span').forEach(s => {
        s.style.color = s.innerText === cat ? '#00A5AF' : '#757575';
    });
}

function showPage(page) {
    document.getElementById('page-home').style.display = page === 'home' ? 'block' : 'none';
    document.getElementById('page-editor').style.display = page === 'editor' ? 'block' : 'none';
    if(page === 'home') renderArticles(articles);
}

// Sistem Login Wajib
function toggleAuth() {
    if (currentUser) {
        if(confirm('Apakah Anda ingin Logout?')) {
            localStorage.removeItem('my_auth_user');
            currentUser = null;
            updateAuthUI();
            showPage('home');
        }
    } else {
        document.getElementById('login-modal').style.display = 'flex';
    }
}

function login() {
    const name = document.getElementById('login-name').value;
    if (name.trim().length > 2) {
        currentUser = name;
        localStorage.setItem('my_auth_user', name);
        document.getElementById('login-modal').style.display = 'none';
        updateAuthUI();
        alert(`Selamat datang, ${name}! Sekarang Anda bisa menulis artikel.`);
    } else {
        alert('Masukkan nama minimal 3 karakter.');
    }
}

function updateAuthUI() {
    const btn = document.getElementById('auth-btn');
    const display = document.getElementById('user-display');
    if (currentUser) {
        btn.innerText = 'Logout';
        display.innerText = `Halo, ${currentUser}`;
    } else {
        btn.innerText = 'Login';
        display.innerText = '';
    }
}

// Cek Login Sebelum Menulis
function checkAuthAndWrite() {
    if (!currentUser) {
        alert('Maaf, Anda harus Login terlebih dahulu agar nama Anda tercantum otomatis sebagai penulis.');
        document.getElementById('login-modal').style.display = 'flex';
    } else {
        showPage('editor');
    }
}

// Publikasi Artikel & Masuk Kategori Otomatis
function publishArticle() {
    const title = document.getElementById('post-title').value;
    const cat = document.getElementById('post-category').value;
    const content = document.getElementById('post-content').value;

    if (!title || content.length < 50) {
        alert('Harap isi Judul dan Konten (min. 50 karakter).');
        return;
    }

    const newArticle = {
        id: Date.now(),
        title: title,
        category: cat,
        content: content,
        author: currentUser, // Nama diambil otomatis dari sistem login
        date: new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' })
    };

    articles.unshift(newArticle);
    localStorage.setItem('my_db_articles', JSON.stringify(articles));

    alert(`Artikel berhasil tayang di kategori ${cat}!`);
    
    // Reset & Balik ke Home
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    showPage('home');
}

// Inisialisasi Awal
window.onload = () => {
    updateAuthUI();
    renderArticles(articles);
};
