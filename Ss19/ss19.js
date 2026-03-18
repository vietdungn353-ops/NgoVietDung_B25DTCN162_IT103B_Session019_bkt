let contacts = [
    {
        name: 'Nguyễn Văn An',
        phone: '0901234567',
        email: 'nguyenvanan@email.com'
    },
    {
        name: 'Trần Thị Bình',
        phone: '0912345678',
        email: 'tranthibinh@email.com'
    }
];

let editingIndex = -1;

const form = document.getElementById('contact-form');
const tbody = document.getElementById('contact-tbody');
const nameInput = document.getElementById('contact-name');
const phoneInput = document.getElementById('contact-phone');
const emailInput = document.getElementById('contact-email');
const submitBtn = document.querySelector('.btn-add');

function renderTable() {
    tbody.innerHTML = '';

    for (let i = 0; i < contacts.length; i++) {
        let contact = contacts[i];
        let tr = document.createElement('tr');

        tr.innerHTML = 
            '<td>' + (i + 1) + '</td>' +
            '<td>' + contact.name + '</td>' +
            '<td>' + contact.phone + '</td>' +
            '<td>' + contact.email + '</td>' +
            '<td>' +
                '<div class="action-buttons">' +
                    '<button class="btn-edit" onclick="prepareEdit(' + i + ')">Sửa</button>' +
                    '<button class="btn-delete" onclick="deleteItem(' + i + ')">Xóa</button>' +
                '</div>' +
            '</td>';

        tbody.appendChild(tr);
    }
}

function checkValidate(name, phone, email) {
    if (name === '' || phone === '' || email === '') {
        alert('Vui lòng nhập đầy đủ thông tin!');
        return false;
    }

    if (phone.length < 10 || phone.length > 11) {
        alert('Số điện thoại phải từ 10-11 số!');
        return false;
    }

    if (email.indexOf('@') === -1) {
        alert('Email không hợp lệ!');
        return false;
    }

    for (let i = 0; i < contacts.length; i++) {
        if (i !== editingIndex && contacts[i].email === email) {
            alert('Email này đã tồn tại!');
            return false;
        }
    }

    return true;
}

form.onsubmit = function (e) {
    e.preventDefault();

    let name = nameInput.value.trim();
    let phone = phoneInput.value.trim();
    let email = emailInput.value.trim();

    if (checkValidate(name, phone, email) === false) {
        return;
    }

    if (editingIndex === -1) {
        let newContact = {
            name: name,
            phone: phone,
            email: email
        };
        contacts.push(newContact);
    } else {
        contacts[editingIndex].name = name;
        contacts[editingIndex].phone = phone;
        contacts[editingIndex].email = email;
        
        editingIndex = -1;
        submitBtn.textContent = 'Thêm';
    }

    form.reset();
    renderTable();
};

function prepareEdit(index) {
    editingIndex = index;
    let contact = contacts[index];

    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    emailInput.value = contact.email;

    submitBtn.textContent = 'Cập nhật';
}

function deleteItem(index) {
    let confirmDelete = confirm('Bạn có muốn xóa không?');
    if (confirmDelete === true) {
        contacts.splice(index, 1);
        renderTable();
    }
}

renderTable();