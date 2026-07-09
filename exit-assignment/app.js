let snacks = [];

const list = document.querySelector('#list');
const search = document.querySelector('#search');
const form = document.querySelector('#form');
const errorEl = document.querySelector('#error');

const render = (snacksToShow) => {
    list.textContent = '';

    snacksToShow.forEach((snack) => {
        const li = document.createElement('li');
        li.dataset.id = snack.id;

        li.textContent = `${snack.name} --- ${snack.category} --- ${snack.calories} cal`;

        list.appendChild(li);
    });
};

const loadSnacks = async () => {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }
        const data = await response.json();
        snacks = data.snacks;
        render(snacks);
    } catch (error) {
        errorEl.textContent = 'Failed to load snacks.';
        console.error('Failed to load snacks:', error.message)
    }
};

loadSnacks();

const getFilteredSnacks = () => {
    const query = search.value.trim().toLowerCase();
    if (query === '') {
        return snacks;
    }
    return snacks.filter((snack) => snack.name.toLowerCase().includes(query));
};

search.addEventListener('input', () => {
    render(getFilteredSnacks());
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.querySelector('input[name="name"]');
    const categoryInput = document.querySelector('input[name="category"]');
    const caloriesInput = document.querySelector('input[name="calories"]');

    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();
    const caloriesRaw = caloriesInput.value.trim();
    const calories = Number(caloriesRaw);

    if (!name || !category || !caloriesRaw) {
        errorEl.textContent = 'All fields are required.';
        return;
    }

    if (isNaN(calories) || calories <= 0) {
        errorEl.textContent = 'Calories must be a positive number.';
        return;
    }

    const newId = snacks.length > 0 ? Math.max(...snacks.map((snack) => snack.id)) + 1 : 1;
    
    snacks.push({ id: newId, name, category, calories });

    form.reset();
    errorEl.textContent = '';
    render(getFilteredSnacks());
});

list.addEventListener('click', (event) => {
    const li = event.target.closest('li');
    if (!li) {
        return;
    }
    li.classList.toggle('eaten');
});