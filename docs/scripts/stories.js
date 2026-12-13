// Community Stories & Auth Guard Logic
(function () {
    function getLoggedInUser() {
        const rawUser =
            localStorage.getItem('currentUser') ||
            sessionStorage.getItem('currentUser') ||
            localStorage.getItem('user');

        if (!rawUser) return null;

        try {
            const parsed = JSON.parse(rawUser);
            return parsed.username || parsed.name || parsed.email || rawUser;
        } catch {
            return rawUser;
        }
    }

    // 1. Handle create-story.html logic
    const createStoryForm = document.getElementById('createStoryForm');
    if (createStoryForm) {
        const activeUser = getLoggedInUser();
        if (!activeUser) {
            window.location.replace('auth.html?redirect=create-story.html');
            return;
        }

        const authorDisplay = document.getElementById('authorDisplay');
        if (authorDisplay) {
            authorDisplay.textContent = activeUser;
        }

        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            sessionStorage.removeItem('currentUser');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });

        createStoryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newStory = {
                id: 'user-story-' + Date.now(),
                title: document.getElementById('storyTitle').value.trim(),
                category: document.getElementById('storyCategory').value,
                image_url:
                    document.getElementById('storyImage').value.trim() ||
                    'https://placehold.co/800x450/1d4ed8/ffffff?text=Reader+Story',
                description: document.getElementById('storySummary').value.trim(),
                author: activeUser,
                published_at: new Date().toISOString(),
                isUserStory: true
            };

            const existingStories = JSON.parse(localStorage.getItem('userStories') || '[]');
            existingStories.unshift(newStory);
            localStorage.setItem('userStories', JSON.stringify(existingStories));

            window.location.href = 'index.html';
        });
    }

    // 2. Handle index.html community stories & nav visibility
    const userNewsGrid = document.getElementById('user-news-grid');
    const communitySection = document.getElementById('community-stories-section');

    if (userNewsGrid && communitySection) {
        const activeUser = getLoggedInUser();
        const drawerLink = document.getElementById('drawerCreateStoryLink');
        const navCreateBtn = document.getElementById('navCreateStoryBtn');
        const sectionCreateBtn = document.getElementById('sectionCreateStoryBtn');

        if (activeUser) {
            if (drawerLink) {
                drawerLink.classList.remove('disabled');
                drawerLink.removeAttribute('aria-disabled');
                drawerLink.href = 'create-story.html';
                drawerLink.textContent = 'Create A Story';
            }
            navCreateBtn?.classList.remove('d-none');
            sectionCreateBtn?.classList.remove('d-none');
        }

        function renderUserStories(category = 'all') {
            const allStories = JSON.parse(localStorage.getItem('userStories') || '[]');
            const filtered =
                category === 'all'
                    ? allStories
                    : allStories.filter((s) => s.category === category);

            if (filtered.length === 0) {
                communitySection.classList.add('d-none');
                userNewsGrid.innerHTML = '';
                return;
            }

            communitySection.classList.remove('d-none');
            userNewsGrid.innerHTML = filtered
                .map(
                    (story) => `
                    <div class="col">
                        <article class="card h-100">
                            <img src="${story.image_url}" class="card-img-top" alt="${story.title}" onerror="this.src='https://placehold.co/800x450/1d4ed8/ffffff?text=Reader+Story'">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge bg-primary text-uppercase">${story.category}</span>
                                    <span class="badge bg-light text-dark border">Community</span>
                                </div>
                                <h3 class="card-title">${story.title}</h3>
                                <p class="card-text">${story.description}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between align-items-center">
                                <span>By <strong>${story.author}</strong></span>
                                <span>${new Date(story.published_at).toLocaleDateString()}</span>
                            </div>
                        </article>
                    </div>
                `
                )
                .join('');
        }

        renderUserStories('all');

        document.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                renderUserStories(btn.dataset.category || 'all');
            });
        });
    }
})();
// Community Stories & Auth Guard Logic
(function () {
    let activeCategoryFilter = 'all';

    function getLoggedInUser() {
        const rawUser =
            localStorage.getItem('currentUser') ||
            sessionStorage.getItem('currentUser') ||
            localStorage.getItem('user');

        if (!rawUser) return null;

        try {
            const parsed = JSON.parse(rawUser);
            return parsed.username || parsed.name || parsed.email || rawUser;
        } catch {
            return rawUser;
        }
    }

    function escapeHtml(value) {
        const div = document.createElement('div');
        div.textContent = String(value ?? '');
        return div.innerHTML;
    }

    function escapeAttr(value) {
        return escapeHtml(value).replace(/"/g, '&quot;');
    }

    // 1. Handle create-story.html logic
    const createStoryForm = document.getElementById('createStoryForm');
    if (createStoryForm) {
        const activeUser = getLoggedInUser();
        if (!activeUser) {
            window.location.replace('auth.html?redirect=create-story.html');
            return;
        }

        const authorDisplay = document.getElementById('authorDisplay');
        if (authorDisplay) {
            authorDisplay.textContent = activeUser;
        }

        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            sessionStorage.removeItem('currentUser');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });

        createStoryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newStory = {
                id: 'user-story-' + Date.now(),
                title: document.getElementById('storyTitle').value.trim(),
                category: document.getElementById('storyCategory').value,
                image_url:
                    document.getElementById('storyImage').value.trim() ||
                    'https://placehold.co/800x450/1d4ed8/ffffff?text=Reader+Story',
                description: document.getElementById('storySummary').value.trim(),
                author: activeUser,
                published_at: new Date().toISOString(),
                isUserStory: true
            };

            const existingStories = JSON.parse(localStorage.getItem('userStories') || '[]');
            existingStories.unshift(newStory);
            localStorage.setItem('userStories', JSON.stringify(existingStories));

            window.location.href = 'index.html';
        });
    }

    // 2. Handle index.html community stories, deletion & nav visibility
    const userNewsGrid = document.getElementById('user-news-grid');
    const communitySection = document.getElementById('community-stories-section');

    if (userNewsGrid && communitySection) {
        const activeUser = getLoggedInUser();
        const drawerLink = document.getElementById('drawerCreateStoryLink');
        const navCreateBtn = document.getElementById('navCreateStoryBtn');
        const sectionCreateBtn = document.getElementById('sectionCreateStoryBtn');

        if (activeUser) {
            if (drawerLink) {
                drawerLink.classList.remove('disabled');
                drawerLink.removeAttribute('aria-disabled');
                drawerLink.href = 'create-story.html';
                drawerLink.textContent = 'Create A Story';
            }
            navCreateBtn?.classList.remove('d-none');
            sectionCreateBtn?.classList.remove('d-none');
        }

        function deleteUserStory(storyId) {
            const currentUser = getLoggedInUser();
            if (!currentUser) return;

            const allStories = JSON.parse(localStorage.getItem('userStories') || '[]');
            const target = allStories.find((s) => s.id === storyId);
            if (!target || target.author !== currentUser) return;

            const updatedStories = allStories.filter((s) => s.id !== storyId);
            localStorage.setItem('userStories', JSON.stringify(updatedStories));
            renderUserStories(activeCategoryFilter);
        }

        function renderUserStories(category = 'all') {
            activeCategoryFilter = category;
            const currentUser = getLoggedInUser();
            const allStories = JSON.parse(localStorage.getItem('userStories') || '[]');
            const filtered =
                category === 'all'
                    ? allStories
                    : allStories.filter((s) => s.category === category);

            if (filtered.length === 0) {
                communitySection.classList.add('d-none');
                userNewsGrid.innerHTML = '';
                return;
            }

            communitySection.classList.remove('d-none');
            userNewsGrid.innerHTML = filtered
                .map((story) => {
                    const canDelete = Boolean(currentUser && story.author === currentUser);
                    const deleteBtnHtml = canDelete
                        ? `<button type="button" class="btn btn-outline-danger btn-sm delete-story-btn" data-story-id="${escapeAttr(story.id)}">Delete</button>`
                        : '';

                    return `
                    <div class="col">
                        <article class="card h-100">
                            <img src="${escapeAttr(story.image_url)}" class="card-img-top" alt="${escapeAttr(story.title)}" onerror="this.src='https://placehold.co/800x450/1d4ed8/ffffff?text=Reader+Story'">
                            <div class="card-body d-flex flex-column">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge bg-primary text-uppercase">${escapeHtml(story.category)}</span>
                                    <span class="badge bg-light text-dark border">Community</span>
                                </div>
                                <h3 class="card-title">${escapeHtml(story.title)}</h3>
                                <p class="card-text flex-grow-1">${escapeHtml(story.description)}</p>
                                ${deleteBtnHtml ? `<div class="mt-3 pt-2 border-top d-flex justify-content-end">${deleteBtnHtml}</div>` : ''}
                            </div>
                            <div class="card-footer d-flex justify-content-between align-items-center">
                                <span>By <strong>${escapeHtml(story.author)}</strong></span>
                                <span>${escapeHtml(new Date(story.published_at).toLocaleDateString())}</span>
                            </div>
                        </article>
                    </div>
                `;
                })
                .join('');
        }

        userNewsGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('.delete-story-btn');
            if (!btn) return;
            const storyId = btn.dataset.storyId;
            if (storyId && window.confirm('Delete this community story?')) {
                deleteUserStory(storyId);
            }
        });

        renderUserStories('all');

        document.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                renderUserStories(btn.dataset.category || 'all');
            });
        });
    }
})();