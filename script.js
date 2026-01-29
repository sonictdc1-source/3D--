const facts = [
    "Перший 3D-принтер був створений у 1986 році.",
    "3D-друк використовується для створення людських органів.",
    "Будинки можна друкувати за допомогою 3D-принтера.",
    "Деякі деталі для космічних кораблів друкують на 3D-принтерах."
];

function showFact() {
    const factText = document.getElementById("fact");
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factText.textContent = randomFact;
}
