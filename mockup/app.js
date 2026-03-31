document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatContainer = document.getElementById('chatContainer');
    const typingIndicator = document.getElementById('typingIndicator');

    // Smooth entry animations for dashboard cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease ' + (index * 0.1) + 's';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });

    // AI Chat Mockup Logic
    const mockResponses = [
        "Analyzing alternate routes for SHP-8921. Calculating safe distance from Cyclone Freddy...",
        "I've found 3 safe routing alternatives. The optimal route deviates south towards the Maldives, adding 18 hours to transit time but reducing weather risk score to 3%. Shall I confirm this route via MarineTraffic?",
        "Route updated successfully. Notifications have been dispatched to the vessel captain and destination port authority in Rotterdam."
    ];

    let responseIndex = 0;

    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        msgDiv.innerHTML = `<p>${text}</p>`;
        
        // Insert before typing indicator
        chatContainer.insertBefore(msgDiv, typingIndicator);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        // User message
        addMessage(text, true);
        chatInput.value = '';

        // Show typing
        typingIndicator.style.display = 'flex';
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // AI Mock response delay
        setTimeout(() => {
            typingIndicator.style.display = 'none';
            if (responseIndex < mockResponses.length) {
                addMessage(mockResponses[responseIndex]);
                responseIndex++;
                
                // If it's the second response (with options), show a "Confirm Route" button organically
                if (responseIndex === 2) {
                    const lastMsg = chatContainer.children[chatContainer.children.length - 2];
                    const btnHtml = `<div class="action-buttons"><button class="btn-secondary" id="confirmRouteBtn">Confirm Route</button></div>`;
                    lastMsg.insertAdjacentHTML('beforeend', btnHtml);
                    
                    document.getElementById('confirmRouteBtn').addEventListener('click', function() {
                        this.innerText = 'Confirmed';
                        this.style.background = 'var(--cyan)';
                        this.style.color = '#000';
                        handleSendMock("Yes, confirm the south route.");
                    });
                }
            } else {
                addMessage("I'm monitoring the situation continuously. Let me know if you need anything else.");
            }
        }, 2000 + Math.random() * 1000); // 2-3 sec realistic delay
    }

    function handleSendMock(text) {
        addMessage(text, true);
        typingIndicator.style.display = 'flex';
        setTimeout(() => {
            typingIndicator.style.display = 'none';
            addMessage(mockResponses[responseIndex]);
            responseIndex++;
            updateSidebarMock();
        }, 1500);
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Sidebar Mock updates
    function updateSidebarMock() {
        // Change Rerouting to Rerouted
        const badges = document.querySelectorAll('.status-badge');
        badges.forEach(b => {
            if(b.innerText === 'Rerouting') {
                b.innerText = 'Rerouted';
                b.className = 'status-badge success';
            }
        });

        // Change Alert count
        const alertBadge = document.querySelector('.badge');
        if(alertBadge) alertBadge.innerText = '2';

        // Update SVG line color to simulate successful AI operation (Cyan solid)
        const aiRoute = document.querySelector('.ai-route');
        if(aiRoute) {
            aiRoute.style.strokeDasharray = 'none';
            aiRoute.style.animation = 'none';
            aiRoute.style.filter = 'drop-shadow(0 0 10px var(--cyan))';
        }
    }
});
