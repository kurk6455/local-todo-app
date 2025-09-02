const inputBox = document.querySelector('#inputBox');
const addBtn = document.querySelector('#addBtn');
const todoList = document.querySelector('#todoList');

let data = [];
function generateID(){
    return `todo-${Date.now()}`;
}

async function loadData(method, id, value) {
    const response = await axios({
        url : 'http://localhost:8000/',
        method : method, 
        data : {
            id : id, value : value
        }
    })
    data = response.data;
    const { length } = data;

    todoList.innerHTML = "";
    for (let i = 0; i < length; i++) {
        //Creating the todo Ele
        const ele = document.createElement('li');
        ele.setAttribute('id', data[i].id);

        //Inside todo Ele
        ele.innerHTML = `<div>${data[i].value}</div>
        <button onclick="deleteFn('${data[i].id}')">Delete</button>
        <button onclick="updateFn('${data[i].id}')">Update</button>`

        //Inserting it to the Todo-List
        todoList.appendChild(ele);
    }
}
loadData();


addBtn.addEventListener('click', (e) => {
    const inputValue = inputBox.value;
    if (!inputValue) return;

    loadData('post', generateID(), inputValue);

    inputBox.value = "";
})


//Delete function
function deleteFn(uuid) {
    loadData('delete', uuid);
}

//Update function
function updateFn(uuid) {
    const ele = document.getElementById(uuid);
    const divValue = ele.querySelector('div').innerText;
    ele.innerHTML = `<input type='text' placeholder='${divValue}'"/>
    <button onclick="saveFn('${uuid}')">save</button>`
}
function saveFn(uuid) {
    const ele = document.getElementById(uuid);
    const saveValue = ele.querySelector('input').value;
    loadData('put', uuid, saveValue);
}

