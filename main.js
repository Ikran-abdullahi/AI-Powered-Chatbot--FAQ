// 1. QAYBTA CSS (Design-ka bogga oo dhan halkan ku dhex qor)
const style = document.createElement('style');
style.textContent = `
    :root { --primary: #2c3e50; --accent: #2ecc71; --light: #f4f4f4; }
    body { font-family: 'Segoe UI', Arial; margin: 0; background: var(--light); padding-bottom: 60px; }
    
    header { background: var(--primary); color: white; padding: 20px; text-align: center; }
    nav { margin-top: 15px; }
    nav a { color: white; margin: 0 15px; text-decoration: none; font-weight: bold; cursor: pointer; padding: 8px 15px; border-radius: 5px; }
    nav a:hover, nav a.active { background: var(--accent); }

    .container { max-width: 800px; margin: 20px auto; padding: 20px; }
    section { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); display: none; }
    
    /* Chatbox Style */
    #chatbox { height: 300px; overflow-y: auto; border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; background: #fafafa; border-radius: 8px; display: flex; flex-direction: column; }
    .msg { margin-bottom: 12px; padding: 10px 15px; border-radius: 15px; max-width: 75%; font-size: 15px; }
    .bot-msg { background: #e9ecef; align-self: flex-start; }
    .user-msg { background: var(--accent); color: white; align-self: flex-end; }

    .input-group { display: flex; gap: 10px; }
    input, textarea { flex: 1; padding: 12px; border: 1px solid #ccc; border-radius: 8px; }
    button { background: var(--primary); color: white; border: none; padding: 10px 25px; border-radius: 8px; cursor: pointer; font-weight: bold; }
    button:hover { background: var(--accent); }

    /* About Us Style */
    .info-card { background: #f8f9fa; padding: 20px; border-left: 6px solid var(--accent); margin-top: 15px; }
    .info-card p { margin: 10px 0; font-size: 17px; }

    footer { position: fixed; bottom: 0; width: 100%; background: var(--primary); color: white; text-align: center; padding: 15px; }
`;
document.head.appendChild(style);

// 2. QAYBTA HTML (Dhisidda interface-ka)
const app = document.getElementById('app');
app.innerHTML = `
    <header>
        <h1><i class="fas fa-robot"></i> AI FAQ Assistant</h1>
        <nav>
            <a onclick="showSection('home')" id="nav-home" class="active">Home</a>
            <a onclick="showSection('help')" id="nav-help">Help (Train)</a>
            <a onclick="showSection('about')" id="nav-about">About Us</a>
        </nav>
    </header>

    <main class="container">
        <section id="home" style="display: block;">
            <h2>Chat with Me</h2>
            <div id="chatbox"></div>
            <div class="input-group">
                <input type="text" id="userInput" placeholder="Weydii su'aal...">
                <button id="sendBtn"><i class="fas fa-paper-plane"></i></button>
            </div>
        </section>

        <section id="help">
            <h2><i class="fas fa-tools"></i> Help & Training</h2>
            <p>Bar bot-ka su'aalo iyo jawaabo cusub:</p>
            <div class="info-card">
                <input type="text" id="newQ" placeholder="Su'aasha..." style="margin-bottom:10px;"><br>
                <textarea id="newA" placeholder="Jawaabta..." rows="3"></textarea><br>
                <button id="addFaqBtn" style="margin-top:10px;">Add FAQ</button>
                <p id="status" style="color:green; font-weight:bold; margin-top:10px;"></p>
            </div>
        </section>

        <section id="about">
            <h2><i class="fas fa-user-graduate"></i> Student Information</h2>
            <div class="info-card">
                <p><strong>Name:</strong> Ikran Abdullahi Ibrahim</p>
                <p><strong>ID:</strong> C5240003</p>
                <p><strong>Class:</strong> CM241</p>
                <p><strong>Project Name:</strong> AI-Poweres Chatbot- FAQ </p>
                <p><strong>University:</strong> Jamhuuriyo University</p>
            </div>
            <p style="margin-top:20px;">Kani waa chatbot loogu talagalay inuu ka jawaabo su'aalaha (FAQ) si otomaatig ah.</p>
        </section>
    </main>

    <footer>&copy; 2026 AI Chatbot FAQ | Created by Ikraan Abdulahi Ibraahim</footer>
`;

// 3. QAYBTA LOGIC (Shaqada JS bogga)

// Kala bedelka boggaga (Navigation)
window.showSection = function(id) {
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    
    document.getElementById(id).style.display = 'block';
    document.getElementById('nav-' + id).classList.add('active');
};

// Data-da Bilowga ah
let faqs = [
    { q: "subax wanaagsan", a: "Subax wanaagsan! Maxaan ku caawiyaa?" },
    { q: "kumay tahay", a: "Waxaan ahay AI Bot oo ay samaysay Ikraan." },
    { q: "caawimo", a: "Haa, fadlan weydii su'aasha aad qabto." }
];

// Shaqada Chat-ka
const chatbox = document.getElementById('chatbox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

function addChat(role, text, type) {
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerHTML = `<strong>${role}:</strong> ${text}`;
    chatbox.appendChild(div);
    chatbox.scrollTop = chatbox.scrollHeight;
}

// Bot Message bilow ah
addChat("Bot", "Asc! Sideen kuu caawin karaa?", "bot-msg");

sendBtn.onclick = () => {
    const text = userInput.value.toLowerCase().trim();
    if (!text) return;

    addChat("You", text, "user-msg");
    userInput.value = "";

    const match = faqs.find(f => text.includes(f.q));
    setTimeout(() => {
        if (match) {
            addChat("Bot", match.a, "bot-msg");
        } else {
            addChat("Bot", "Wali ma baran jawaabtaas. Fadlan Help iigu dar!", "bot-msg");
        }
    }, 600);
};

// Training Bot-ka (Help Section)
const addFaqBtn = document.getElementById('addFaqBtn');
addFaqBtn.onclick = () => {
    const q = document.getElementById('newQ').value.toLowerCase().trim();
    const a = document.getElementById('newA').value.trim();
    const status = document.getElementById('status');

    if (q && a) {
        faqs.push({ q, a });
        status.innerText = "Successfully added!";
        document.getElementById('newQ').value = "";
        document.getElementById('newA').value = "";
        setTimeout(() => status.innerText = "", 3000);
    }
};