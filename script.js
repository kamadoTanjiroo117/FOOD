const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

document.addEventListener('DOMContentLoaded', () => {
    // Focus input on load
    userInput.focus();
});

// Set input value from suggestion chips
function setInput(text) {
    userInput.value = text;
    sendMessage();
}

// User presses Enter
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && userInput.value.trim() !== '') {
        sendMessage();
    }
});

// User clicks Send button
sendBtn.addEventListener('click', () => {
    if (userInput.value.trim() !== '') {
        sendMessage();
    }
});

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;
    
    // Disable input while processing
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;
    
    // Avoid double clicks
    
    addMessage(text, 'user');
    
    // Show typing indicator
    const typingId = showTypingIndicator();
    
    // Simulate API delay, then generate response
    setTimeout(() => {
        removeTypingIndicator(typingId);
        const response = generateAIResponse(text);
        addMessage(response, 'bot');
        
        // Re-enable input
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }, 1500 + Math.random() * 1000); // 1.5 - 2.5s delay
}

function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    // Handle specific HTML content vs text content
    let parsedContent = content;
    
    // Simple bolding parser if plain text has Strong tags or *
    if (sender === 'bot') {
        parsedContent = parseCookingResponse(content);
    }

    messageDiv.innerHTML = `
        <div class="message-avatar">
            ${sender === 'user' ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>'}
        </div>
        <div class="message-content">
            ${sender === 'bot' ? parsedContent : `<p>${escapeHTML(content)}</p>`}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const id = 'typing-' + Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.className = `message bot-message`;
    messageDiv.id = id;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fa-solid fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    return id;
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHTML(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/* NICE COOKING KNOWLEDGE BASE
   Expert Cooking Assistant Logic
*/
function generateAIResponse(query) {
    query = query.toLowerCase();
    
    // 1. Ingredients matching
    if (query.includes('rice') && query.includes('eggs')) {
        return `
            <h3>Egg Fried Rice 🍚</h3>
            <p>You can make a delicious, quick Egg Fried Rice with those ingredients! Here is a simple recipe to get it perfect on the first try.</p>
            <p><strong>Ingredients:</strong></p>
            <ul>
                <li>1 cup cooked rice (preferably cooled or day-old)</li>
                <li>2 eggs</li>
                <li>1 tbsp oil (sesame or vegetable)</li>
                <li>1 small onion, chopped (optional)</li>
                <li>1 clove garlic, minced (optional)</li>
                <li>1-2 tbsp soy sauce</li>
            </ul>
            <p><strong>Steps:</strong></p>
            <ol class="recipe-steps">
                <li>Cook 1 cup of rice and let it cool completely (this prevents it from becoming mushy).</li>
                <li>Heat 1 tbsp oil in a pan or wok. Scramble the 2 eggs until just cooked, then set them aside.</li>
                <li>In the same pan, add a bit more oil and sauté the chopped onion and garlic until fragrant.</li>
                <li>Add the cooled rice, breaking up any clumps. Add the cooked eggs back in.</li>
                <li>Drizzle with soy sauce, add any vegetables you have, and stir-fry for 5 minutes. Serve hot!</li>
            </ol>
            <p><em>Pro Tip: Day-old cold rice is the secret to restaurant-quality fried rice!</em></p>
        `;
    }
    
    // 2. Exact Recipe Match
    if (query.includes('pancakes')) {
        return `
            <h3>Classic Fluffy Pancakes 🥞</h3>
            <p>Here is my foolproof recipe for the fluffiest, most delicious pancakes.</p>
            <p><strong>Ingredients:</strong></p>
            <ul>
                <li>1 cup all-purpose flour</li>
                <li>1 cup milk</li>
                <li>1 large egg</li>
                <li>1 tbsp sugar</li>
                <li>1 tsp baking powder</li>
                <li>A pinch of salt</li>
                <li>Butter for cooking</li>
            </ul>
            <p><strong>Steps:</strong></p>
            <ol class="recipe-steps">
                <li>Mix the flour, sugar, baking powder, and salt in a bowl.</li>
                <li>In a separate bowl, whisk together the milk and the egg.</li>
                <li>Combine wet and dry ingredients. Don't overmix—lumps are okay!</li>
                <li>Heat a non-stick pan over medium heat and melt a little butter. Pour a ladle of batter.</li>
                <li>Cook until bubbles form on the surface and the edges look set (about 2 minutes), then flip and cook the other side until golden brown.</li>
                <li>Serve hot with local honey, maple syrup, or fresh fruits.</li>
            </ol>
        `;
    }
    
    if (query.includes('vegan') || query.includes('healthy')) {
        return `
            <h3>Healthy Vegan Quinoa Bowl 🥗</h3>
            <p>A nutritious, quick, and satisfying vegan meal.</p>
            <p><strong>Ingredients:</strong></p>
            <ul>
                <li>1/2 cup quinoa (rinsed)</li>
                <li>1 cup water or vegetable broth</li>
                <li>1 cup canned chickpeas, rinsed</li>
                <li>1 cup spinach or kale</li>
                <li>1/2 avocado, sliced</li>
                <li>Lemon juice, olive oil, salt, and pepper</li>
            </ul>
            <p><strong>Steps:</strong></p>
            <ol class="recipe-steps">
                <li>Boil the water/broth. Add quinoa, reduce heat, cover, and simmer for 15 minutes.</li>
                <li>In a small pan, briefly sauté chickpeas with a pinch of paprika or cumin.</li>
                <li>Assemble the bowl: base of quinoa, topped with chickpeas, greens, and sliced avocado.</li>
                <li>Drizzle with a dressing made of olive oil, fresh lemon juice, salt, and pepper.</li>
            </ol>
        `;
    }
    
    if (query.includes('substitute') || query.includes('replace')) {
        return `
            <h3>Cooking Substitutions 🔄</h3>
            <p>Running out of an ingredient happens to the best of us! Here are some reliable substitutions:</p>
            <ul>
                <li><strong>Buttermilk:</strong> 1 cup milk + 1 tbsp lemon juice or white vinegar (let sit 5 mins).</li>
                <li><strong>Eggs (Baking):</strong> 1/4 cup applesauce OR 1/2 mashed banana OR 1 tbsp flaxseed meal + 3 tbsp water per egg.</li>
                <li><strong>Heavy Cream:</strong> 3/4 cup milk + 1/4 cup melted butter.</li>
                <li><strong>Brown Sugar:</strong> 1 cup white sugar + 1 tbsp molasses.</li>
            </ul>
            <p>Let me know if you are looking for a substitute for a specific ingredient!</p>
        `;
    }

    // Default response using generic culinary assistant persona
    return `
        <p>That sounds wonderful! As an expert from NICE COOKING, I'd love to help you with that.</p>
        <p>Could you provide a few more details? For example, are you looking for a full recipe, a specific cooking technique, or do you have a set of ingredients you'd like me to build a recipe around?</p>
        <p>I specialize in everything from Indian and Italian to quick snacks and vegan alternatives!</p>
    `;
}

// Helper to safely parse basic formatting without full markdown library
function parseCookingResponse(html) {
    // If we're already sending formatted HTML from our knowledge base
    return html;
}
