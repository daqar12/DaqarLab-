const blogPosts = [
    {
        title: "Mastering CSS Grid: The Ultimate Guide",
        category: "Web Design",
        date: "Jan 12, 2026",
        readTime: "5 min read",
        excerpt: "Learn how to build complex, responsive layouts with ease using modern CSS Grid techniques...",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Async/Await: Tips & Tricks",
        category: "JavaScript",
        date: "Jan 10, 2026",
        readTime: "8 min read",
        excerpt: "Deep dive into asynchronous JavaScript and how to handle complex API flows efficiently within your apps.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Breaking Into Tech in 2026",
        category: "Career",
        date: "Jan 08, 2026",
        readTime: "4 min read",
        excerpt: "What skills should you focus on this year to land your dream job as a frontend developer? Here is my take.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "The Future of React",
        category: "Web Design",
        date: "Jan 05, 2026",
        readTime: "6 min read",
        excerpt: "Exploring Server Components, Suspense, and the next evolution of the world's most popular library.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "TypeScript Deep Dive",
        category: "JavaScript",
        date: "Jan 02, 2026",
        readTime: "12 min read",
        excerpt: "Type safety is not just a trend. Let's explore how to type your applications for scale and reliability.",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Principles of Minimalist Design",
        category: "UI/UX",
        date: "Dec 28, 2025",
        readTime: "7 min read",
        excerpt: "Less is more. Learn the core principles of creating functional and beautiful minimalist user interfaces.",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800"
    }
];

const blogGrid = document.getElementById('blog-grid');

function renderPosts(posts) {
    if (!blogGrid) return;

    blogGrid.innerHTML = posts.map(post => `
        <article class="blog-card">
            <div class="card-img">
                <span class="card-tag">${post.category}</span>
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="card-content">
                <div class="card-meta">
                    <span><i class="far fa-calendar"></i> ${post.date}</span>
                    <span><i class="far fa-clock"></i> ${post.readTime}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <div class="card-footer">
                    <a href="post.html" class="read-more">Read More <i class="fas fa-chevron-right"></i></a>
                    <button class="btn-icon"><i class="far fa-heart"></i></button>
                </div>
            </div>
        </article>
    `).join('');
}

// Initial render
renderPosts(blogPosts);

// Basic Search Logic
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = blogPosts.filter(post =>
            post.title.toLowerCase().includes(term) ||
            post.excerpt.toLowerCase().includes(term)
        );
        renderPosts(filtered);
    });
}

// Category Pill logic
const pills = document.querySelectorAll('.pill');
pills.forEach(pill => {
    pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const category = pill.textContent;
        if (category === 'All') {
            renderPosts(blogPosts);
        } else {
            const filtered = blogPosts.filter(post => post.category === category);
            renderPosts(filtered);
        }
    });
});
