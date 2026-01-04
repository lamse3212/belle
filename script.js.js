// 1. Live Clock & Greeting
function updateUI() {
    const now = new Date();
    const hours = now.getHours();
    let greet = "Good Evening";
    if (hours < 12) greet = "Good Morning";
    else if (hours < 18) greet = "Good Afternoon";
    
    if(document.getElementById('greeting')) document.getElementById('greeting').innerText = greet;
    if(document.getElementById('live-clock')) document.getElementById('live-clock').innerText = now.toLocaleTimeString();
}
setInterval(updateUI, 1000);
updateUI();

// 2. Theme Toggle
const btn = document.getElementById('theme-toggle');
if(btn) {
    btn.onclick = () => {
        document.body.classList.toggle('dark-mode');
        btn.innerText = document.body.classList.contains('dark-mode') ? "☀️ Light" : "🌙 Dark";
    };
}

// 3. Cart Logic
let count = 0;
document.querySelectorAll('.add-btn').forEach(b => {
    b.onclick = () => {
        count++;
        document.getElementById('cart-count').innerText = count;
        alert("Item added to cart!");
    };
});

// 4. Contact Validation
const form = document.getElementById('contact-form');
if(form) {
    form.onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        if(email.includes('@')) {
            alert("Message sent to the President!");
            form.reset();
        } else {
            alert("Error: Email must contain @");
        }
    };
}