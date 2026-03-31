// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Security Deposit Logic
const amount = document.getElementById("loanAmount");
const deposit = document.getElementById("deposit");

amount.addEventListener("input", () => {
    let value = Number(amount.value);
    let fee = 0;
    if (value >= 100 && value <= 1500) { fee = 150; }
    else if (value > 1500 && value <= 10000) { fee = 200; }
    else if (value > 10000) { fee = 500; }
    deposit.textContent = "Security Deposit: $" + fee;
});