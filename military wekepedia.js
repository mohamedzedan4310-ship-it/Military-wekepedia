const arsenal = [
    { name: "F-35", origin: "USA", evolution: "جيل خامس شبحي" },
    { name: "Leopard 2A7", origin: "Germany", evolution: "دبابة قتال رئيسية" }
];

function init() {
    const app = document.getElementById('app');
    app.innerHTML = arsenal.map(item => `
        <div class="weapon-card">
            <h3>${item.name}</h3>
            <p>المنشأ: ${item.origin}</p>
            <p>التطور: ${item.evolution}</p>
        </div>
    `).join('');
}
init();