let baseURl = "https://jsonplaceholder.typicode.com";

const cl = console.log;

const postForm = document.getElementById("postForm");
const title = document.getElementById("title");
const body = document.getElementById("body");
const userId = document.getElementById("userId");

const editBtn = document.getElementById("editBtn");
const updateBtn = document.getElementById("updateBtn");

const cardContainer = document.getElementById("cardContainer");

const spinner = document.getElementById("spinner");

let postArr = [];

function fetchData(ele) {
  let xhr = new XMLHttpRequest();
  let postUrl = `${baseURl}/posts`;
  xhr.open("GET", postUrl);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      postArr = JSON.parse(xhr.response);

      creatCard(postArr);
    }
  };
}

fetchData();

function creatCard(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += `
    <div class="col-md-4 mt-4" id="${ele.id}">
          <div class="card shadow h-100">
            <div class="card-header"><strong>${ele.title}</strong></div>
            <div class="card-body">
              <p>${ele.body}</p>
              <div class="mt-2"><strong>User ID : ${ele.userId}</strong></div>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-light border-primary" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square text-primary bg-light"></i></button>
              <button class="btn btn-light border-danger"  onclick="onRemove(this)"><i class="fa-solid bg-light text-danger fa-trash"></i></button>
            </div>
          </div>
        </div>
    
    `;
  });
  cardContainer.innerHTML = result;
}

function onSubmit(ele) {
  ele.preventDefault();

  spinner.classList.remove("d-none");

  let newObj = {
    title: title.value,
    body: body.value,
    userId: userId.value,
  };

  postArr.push(newObj);

  let xhr = new XMLHttpRequest();
  let postUrl = `${baseURl}/posts`;
  xhr.open("POST", postUrl);
  xhr.send(JSON.stringify(newObj));
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let response = JSON.parse(xhr.response);
      let div = document.createElement("div");
      div.id = response.id;

      div.className = "col-md-4 mt-4";

      div.innerHTML = `
      
      <div class="card shadow h-100">
            <div class="card-header"><strong>${newObj.title}</strong></div>
            <div class="card-body">
              <p>${newObj.body}<p>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-light border-primary" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square text-primary bg-light"></i></button>
              <button class="btn btn-light border-danger"  onclick="onRemove(this)"><i class="fa-solid bg-light text-danger fa-trash"></i></button>
            </div>
          </div>
      
      `;

      cardContainer.prepend(div);
      spinner.classList.add("d-none");

      swal.fire({
        title: "Post add successfully",
        icon: "success",
        timer: 2000,
      });
    }
  };
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest(".col-md-4").id;
  localStorage.setItem("editId", editId);
  let editUrl = `${baseURl}/posts/${editId}`;
  let xhr = new XMLHttpRequest();
  xhr.open("GET", editUrl);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let editObj = JSON.parse(xhr.response);

      title.value = editObj.title;
      body.value = editObj.body;
      userId.value = editObj.userId;

      editBtn.classList.add("d-none");
      updateBtn.classList.remove("d-none");
    }
    spinner.classList.add("d-none");
  };
  // postForm.reset();
}

function onUpdate() {
  let updateId = localStorage.getItem("editId");

  let updateObj = {
    title: title.value,
    body: body.value,
    userId: userId.value,
  };

  let updateUrl = `${baseURl}/posts/${updateId}`;

  let xhr = new XMLHttpRequest();
  xhr.open("PATCH", updateUrl);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.send(JSON.stringify(updateObj));

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let div = document.getElementById(updateId);

      div.innerHTML = `<div class="card shadow h-100">
                        <div class="card-header"><strong>${updateObj.title}</strong></div>
                        <div class="card-body">
                          <p>${updateObj.body}<p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                          <button class="btn btn-light border-primary" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square text-primary bg-light"></i></button>
                          
                          <button class="btn btn-light border-danger"  onclick="onRemove(this)"><i class="fa-solid bg-light text-danger fa-trash"></i></button>
                        </div>
                      </div>`;

      editBtn.classList.remove("d-none");
      updateBtn.classList.add("d-none");

      Swal.fire({
        title: "Post Updated Successfully",
        icon: "success",
        timer: 2000,
      });
      postForm.reset();
    }
  };
}

function onRemove(ele) {
  spinner.classList.remove("d-none");

  let deleteId = ele.closest(".col-md-4").id;

  Swal.fire({
    title: "Are you sure?",
    text: "You want to delete it!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let delteUrl = `${baseURl}/posts/${deleteId}`;
      let xhr = new XMLHttpRequest();
      xhr.open("DELETE", delteUrl);
      xhr.send(null);
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
          ele.closest(".col-md-4").remove();
          spinner.classList.add("d-none");
        }
      };
    }
  });
}

postForm.addEventListener("submit", onSubmit);
updateBtn.addEventListener("click", onUpdate);
