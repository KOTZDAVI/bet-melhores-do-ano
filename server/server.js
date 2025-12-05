const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for local dev
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend'))); // Serve static files


const DB_FILE = path.join(__dirname, 'db.json');

// Helper to read/write DB
const readDb = () => {
    if (!fs.existsSync(DB_FILE)) {
        const initialData = {
            users: [
                {
                    id: "1",
                    name: "Admin Raccoons",
                    email: "Raccoons", // Using 'Raccoons' as the login identifier/email for admin
                    password: "rtop1",
                    role: "admin", // Added role
                    points: 10000,
                    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWQUwfnMzjAhvgtEG4ebqMst6BindlqS5vouLne8fpwuT8IMK77rQ1RKuxNHNVjl8FYTvnYNrH150DYZ--A6am-FyUHwsdepE6i8pYVxCSGqQFv0o9KJmBDi4_JhgdNXqZqYhDXCAT-V1znKDdAeC9-_DUKMKZnoFyZKXkkhI__g8ajfd3YpAiEUljvdPMpU_jFYAsULhfc7gOIBohwwCab5ntQls1DZ7WuTauOVqW0I05tlBDAjdbVHspge3j8_VKwubwt7eEM1E"
                }
            ],
            categories: [
                {
                    id: "melhor-ator",
                    title: "Melhor Ator",
                    status: "OPEN",
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfSS6G9R0im0YUtf1hQiVl2j985q2PXJl-zxHlBgIyyGQX4YA33NJY0sKjCZsdtM1hTm86ypUA-H_6A92Fz1u7IR2xoGNIIN6vOZ_Q5gm80he7ZX0q0vQzN69ErcXKCf8pix6n6ugL7_2-276kIkt-CjCUjMZvGnz2r80Oy7e5AzVCf8fiYCS4jBIMGPI_OSxLBx9sauOVoZFe3yNr8qOTWCklx2YDOlGfnV496VB5SN76dpvmF2mqAIqPYkVtybc9fSYSr3XP49U",
                    candidates: [
                        { id: "lazaro", name: "Lázaro Ramos", image: "https://picsum.photos/200/200?random=1", pool: 4500 },
                        { id: "selton", name: "Selton Mello", image: "https://picsum.photos/200/200?random=2", pool: 3500 },
                        { id: "wagner", name: "Wagner Moura", image: "https://picsum.photos/200/200?random=3", pool: 2000 },
                    ],
                    totalPool: 10000
                },
                {
                    id: "musica-do-ano",
                    title: "Música do Ano",
                    status: "OPEN",
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsMCZBiVooE1_TS3I3wWQitDT9RHksMegr1OCyhbMD8TFeYQoTX2xFoIyFkW5UEOOf_e4aWiwLVhbciVNbio3DguUa5DDXJ5GaRMRDT-nWNeu5_gyaOR8pKuYuFDE-IxPv8GcvGlwEtIS-6smyQDskJOu1PafwS_JE_S6vUmwSYUAERa0V7S6XeryPNpbMWMXpAWPqInquDKH-uqu_CifBUORLntC2ORUmOMJUJ5eyuYsYse-9p6opCuQo9wqswgtySh4Stb_NLy8",
                    candidates: [
                        { id: "escrito", name: "'Escrito nas Estrelas' - Lauana Prado", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfVnMlZdikeBvjS8GP_eunJvFK6qqxWyJ5LT0SHOQhLppsUUkGQ9UwjwZ9dI-IFq9kSo5kXkmhdf4q_RQHvawwLFkYE7vpWkPHDoNPIr39X_xinJcINHDRTYiKuXfst_fIpE6XQ2Wo4qNYt7bfE-G4c1UsE4ezSFkuttSD40KtqHkMjnBBGK7Zt-WZcUJI8irri9UQegZQ2zz1DuydgVregucN13LJ2ng2qCyJ2KuY4fjzP43O5RSH_NQNqCqqA8_4h5cWSFjTo", pool: 2500 },
                        { id: "nosso-quadro", name: "'Nosso Quadro' - Ana Castela", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoAbXwoOImmXAOtiyHKq0MXChZ_GvrLVA2EIYh8biPzYdqiI7Xj9coAc2X5lsaex_KyoAtYz6FwI2fTXvpEWxW3NUAtdrxm4m07Nku3zxvqH6NK9aIR0SXRrzsROT6sq_ol-pPITvLCZjJSlQZ6Uh0jc6Wn2SZHlz6oIsbG9DiCDsfWgqbboqCzpIRSeqwwvGeHBooG1yP8Qf5rUtF3QF3tOpjUfUS2NJHSnFkH1tZ6wkh-zZPTiwdT89H37QHXGE5AtODcnl145c", pool: 1800 },
                        { id: "chico", name: "'Chico' - Luísa Sonza", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6E8Q6qedonmbX4AOVGobRttYGRaImqVYfRgy_PX4yMSznfmrjPustaSMwLltR16EYDmnwr-m1wkNIEwmG_N2iVchJod0u8JEENqefDCzuTssp-FfoupNxy6OXGKfcll1Ob4J3Nj_pQYwazk0h-mls2WmFWzPbf7O1o7i7XcMzDT8qp4gmFgxj81C8JhP2EOxTIT7DWsIbSJzqr8YVrUfuoYycLRVCBqefoH9LK8G5HxXoafTDH61knYaxDVsjPkODaCQlHAdpcd0", pool: 4000 },
                    ],
                    totalPool: 8300
                }
            ],
            votes: []
        };
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
    }
    return JSON.parse(fs.readFileSync(DB_FILE));
};

const writeDb = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// --- API Endpoints ---

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const db = readDb();
    // Allow login by email OR name (for the 'Raccoons' case)
    const user = db.users.find(u => (u.email === email || u.name === email) && u.password === password);

    if (user) {
        const { password, ...userWithoutPass } = user;
        res.json(userWithoutPass);
    } else {
        res.status(401).json({ error: 'Credenciais inválidas' });
    }
});

// Register
app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;

    // Domain Validation
    if (!email.endsWith('@zipline.com.br')) {
        return res.status(400).json({ error: 'Apenas e-mails @zipline.com.br são permitidos.' });
    }

    const db = readDb();

    // Check existing
    if (db.users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'Usuário já existe.' });
    }

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        role: "user", // Default role
        points: 1000, // Default starting points
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
    };

    db.users.push(newUser);
    writeDb(db);

    const { password: _, ...userWithoutPass } = newUser;
    res.json(userWithoutPass);
});

// Get Categories
app.get('/api/categories', (req, res) => {
    const db = readDb();
    // Calculate odds before sending
    const categoriesWithOdds = db.categories.map(cat => {
        const candidatesWithOdds = cat.candidates.map(cand => {
            const pool = cand.pool || 0;
            const total = cat.totalPool || 0;
            // Avoid div by zero
            const odds = pool === 0 ? 1.0 : (total / pool);
            return {
                ...cand,
                odds: Math.round(odds * 100) / 100,
                votePercentage: total === 0 ? 0 : Math.round((pool / total) * 100)
            };
        });
        return { ...cat, candidates: candidatesWithOdds };
    });
    res.json(categoriesWithOdds);
});

// Create Category
app.post('/api/categories', (req, res) => {
    const db = readDb();
    const newCategory = { ...req.body, totalPool: 0, candidates: req.body.candidates.map(c => ({ ...c, pool: 0 })) };
    db.categories.push(newCategory);
    writeDb(db);
    io.emit('categories_updated', db.categories); // Notify clients
    res.json(newCategory);
});

// Update Category
app.put('/api/categories/:id', (req, res) => {
    const db = readDb();
    const idx = db.categories.findIndex(c => c.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });

    db.categories[idx] = { ...db.categories[idx], ...req.body };
    writeDb(db);
    io.emit('categories_updated', db.categories);
    res.json(db.categories[idx]);
});

// Delete Category
app.delete('/api/categories/:id', (req, res) => {
    const db = readDb();
    db.categories = db.categories.filter(c => c.id !== req.params.id);
    writeDb(db);
    io.emit('categories_updated', db.categories);
    res.json({ success: true });
});

// VOTE (The Core Logic)
app.post('/api/vote', (req, res) => {
    const { userId, categoryId, candidateId, points } = req.body;
    const db = readDb();

    // 1. Validate User
    const userIdx = db.users.findIndex(u => u.id === userId);
    if (userIdx === -1) return res.status(404).json({ error: 'User not found' });

    if (db.users[userIdx].points < points) {
        return res.status(400).json({ error: 'Saldo insuficiente' });
    }

    // 2. Validate Category/Candidate
    const catIdx = db.categories.findIndex(c => c.id === categoryId);
    if (catIdx === -1) return res.status(404).json({ error: 'Category not found' });

    const candIdx = db.categories[catIdx].candidates.findIndex(c => c.id === candidateId);
    if (candIdx === -1) return res.status(404).json({ error: 'Candidate not found' });

    // 3. Execute Transaction
    // Deduct points
    db.users[userIdx].points -= points;

    // Add to pools
    db.categories[catIdx].totalPool = (db.categories[catIdx].totalPool || 0) + points;
    db.categories[catIdx].candidates[candIdx].pool = (db.categories[catIdx].candidates[candIdx].pool || 0) + points;

    // Record Vote
    db.votes.push({
        id: Date.now().toString(),
        userId,
        categoryId,
        candidateId,
        points,
        date: new Date().toISOString()
    });

    writeDb(db);

    // 4. Emit Updates
    // Emit updated categories (with new odds) to everyone
    // We recalculate odds on the fly in the GET endpoint, but here we can just send the raw data and let clients fetch or send computed.
    // Let's send the full updated categories list for simplicity
    const categoriesWithOdds = db.categories.map(cat => {
        const candidatesWithOdds = cat.candidates.map(cand => {
            const pool = cand.pool || 0;
            const total = cat.totalPool || 0;
            const odds = pool === 0 ? 1.0 : (total / pool);
            return {
                ...cand,
                odds: Math.round(odds * 100) / 100,
                votePercentage: total === 0 ? 0 : Math.round((pool / total) * 100)
            };
        });
        return { ...cat, candidates: candidatesWithOdds };
    });

    io.emit('categories_updated', categoriesWithOdds);

    // Return success to the voter
    res.json({
        success: true,
        newBalance: db.users[userIdx].points,
        categories: categoriesWithOdds
    });
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
