// Shared logic for Header and global events

document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    window.addEventListener('auth-change', renderHeader);
});

function renderHeader() {
    const headerContainer = document.getElementById('header-container');
    if (!headerContainer) return;

    const user = auth.getUser();
    const currentPath = window.location.pathname;

    // Admin Check
    const isAdmin = user && user.role === 'admin';

    let navLinks = `
        <a href="/" class="${currentPath === '/' || currentPath === '/index.html' ? 'active' : ''}">Categorias</a>
        <a href="/results.html" class="${currentPath.includes('results') ? 'active' : ''}">Resultados</a>
        <a href="/dashboard.html" class="${currentPath.includes('dashboard') ? 'active' : ''}">Dashboard</a>
    `;

    if (isAdmin) {
        navLinks += `<a href="/admin.html" class="${currentPath.includes('admin') ? 'active' : ''}">Admin</a>`;
    }


    let userSection = '';

    if (user) {
        userSection = `
            <div class="user-actions">
                <button class="btn btn-primary">Adicionar Pontos</button>
                <button class="btn btn-outline">Saldo: ${user.points} Pts</button>
                <a href="/profile.html" class="avatar" style="background-image: url('${user.avatar}')"></a>
                <button onclick="auth.logout()" class="btn" style="color: var(--text-muted); font-size: 0.8rem;">Sair</button>
            </div>
        `;
    } else {
        userSection = `
            <a href="/login.html" class="btn btn-primary">Entrar</a>
        `;
    }

    headerContainer.innerHTML = `
        <header>
            <a href="/" class="logo">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
                </svg>
                Melhores do Ano
            </a>
            <nav class="hidden-mobile">
                ${navLinks}
            </nav>
            ${userSection}
        </header>
    `;
}
