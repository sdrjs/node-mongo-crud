import { AJAX } from './AJAX.js';
import { escapeHtml } from './escapeHtml.js';

const form = document.querySelector('.form');
const users = document.querySelector('.users');

let currentIdElem = null;

getUsers();

form.addEventListener('submit', async e => {
    e.preventDefault();

    const name = form.elements.name.value;
    const age = +form.elements.age.value;

    if (currentIdElem) {
        await editUser({ _id: currentIdElem.textContent, name, age });
    } else {
        await createUser(name, age);
    }

    form.reset();
});

form.addEventListener('reset', e => {
    currentIdElem = null;
});

users.addEventListener('click', e => {
    if ('edit' in e.target.dataset) {
        const { name, age } = getUserData(e.target);
        currentIdElem = e.target.closest('tr').querySelector('[data-id]');

        form.elements.name.value = name;
        form.elements.age.value = age;
    }

    if ('delete' in e.target.dataset) {
        const { _id } = getUserData(e.target);
        currentIdElem = e.target.closest('tr').querySelector('[data-id]');
        deleteUser(_id);
    }
});

function getUserData(elem) {
    const userRow = elem.closest('tr');

    if (!users.contains(userRow)) {
        throw new Error('Element must be inside user row');
    }

    const _id = userRow.querySelector('[data-id]').textContent;
    const name = userRow.querySelector('[data-name]').textContent;
    const age = +userRow.querySelector('[data-age]').textContent;

    return { _id, name, age };
}

function getUserHtml(user) {
    return `
        <tr>
            <td data-id>${escapeHtml(user._id)}</td>
            <td data-name>${escapeHtml(user.name)}</td>
            <td data-age>${escapeHtml(user.age)}</td>
            <td><button data-edit>Изменить</button></td>
            <td><button data-delete>Удалить</button></td>
        </tr>
    `;
}

async function getUsers() {
    const result = await AJAX.get('/api/users');

    const tableBody = users.tBodies[0];

    for (const user of result) {
        tableBody.insertAdjacentHTML('beforeend', getUserHtml(user));
    }
}

async function createUser(name, age) {  
    const result = await AJAX.post('/api/users', { name, age });

    users.tBodies[0].insertAdjacentHTML('beforeend', getUserHtml(result));
}

async function editUser({ _id, ...body }) {
    const result = await AJAX.put(`/api/users/${_id}`, body);

    const oldUserRow = currentIdElem.closest('tr');
    const newUserRow = getUserHtml(result);
    
    oldUserRow.insertAdjacentHTML('afterend', newUserRow);
    oldUserRow.remove();
}

async function deleteUser(id) {
    await AJAX.delete(`/api/users/${id}`);

    currentIdElem.closest('tr').remove();
    currentIdElem = null;
}