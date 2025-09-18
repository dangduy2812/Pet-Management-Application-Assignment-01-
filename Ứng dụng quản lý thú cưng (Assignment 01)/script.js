"use strict";
// Yêu cầu dự án
// 1. Bắt sự kiện Click vào nút "Submit"
// lấy ra các DOM Element mình cần sử dụng
const submitBtn = document.getElementById("submit-btn");
const idInput = document.getElementById("input-id");
const nameInput = document.getElementById("input-name");
const ageInput = document.getElementById("input-age");
const typeInput = document.getElementById("input-type");
const weightInput = document.getElementById("input-weight");
const lengthInput = document.getElementById("input-length");
const colorInput = document.getElementById("input-color-1");
const breedInput = document.getElementById("input-breed");
const vaccinatedInput = document.getElementById("input-vaccinated");
const dewormedInput = document.getElementById("input-dewormed");
const sterilizedInput = document.getElementById("input-sterilized");
// const petArr = []; // Mảng chứa danh sách thú cưng
const bmiBtn = document.getElementById("bmi-btn"); // nút tính BMI
// Bắt sự kiện Click vào nút "Submit"
let petArr = getFromStorage("petArr");
// Lưu vào localStorage
function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Lấy từ localStorage
function getFromStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

//
submitBtn.addEventListener("click", function () {
  // console.log(" Nút Submit đã được click");
  // Lấy giá trị từ các input
  const petData = {
    id: idInput.value,
    name: nameInput.value,
    age: Number(ageInput.value),
    type: typeInput.value,
    weight: Number(weightInput.value),
    length: Number(lengthInput.value),
    color: colorInput.value,
    breed: breedInput.value,
    vaccinated: vaccinatedInput.checked,
    dewormed: dewormedInput.checked,
    sterilized: sterilizedInput.checked,
    date: new Date().toLocaleDateString(), // bổ xung ngày tháng
    bmi: "?", // thêm mới
  };

  // console.log(`petData là :`, petData);
  // ===========================
  // VALIDATION từng mục với alert()
  function valiDate(petData) {
    if (!petData.id) {
      alert("Please enter an ID!");
      return false;
    }
    // Kiểm tra ID có trùng không
    const isDuplicateId = petArr.some((pet) => pet.id === petData.id);
    if (isDuplicateId) {
      alert("ID must be unique!");
      return false;
    }

    if (!petData.name) {
      alert("Please enter a name for your pet!");
      return false;
    }
    if (!petData.age || petData.age < 1 || petData.age > 15) {
      alert("Age must be between 1 and 15!");
      return false;
    }
    if (!petData.type || (petData.type !== "Dog" && petData.type !== "Cat")) {
      alert("Please select a valid type (Dog or Cat)!");
      return false;
    }
    if (!petData.weight || petData.weight < 1 || petData.weight > 15) {
      alert("Weight must be between 1 and 15!");
      return false;
    }
    if (!petData.length || petData.length < 1 || petData.length > 100) {
      alert("Length must be between 1 and 100!");
      return false;
    }
    if (!petData.breed) {
      alert("Please select Breed!");
      return false;
    }
    // If all validations pass
    alert("Submit your pet success!");
    return true;
  }
  //  hảm clearInput
  function ClearInput() {
    idInput.value = "";
    nameInput.value = "";
    ageInput.value = "";
    typeInput.value = "Select Type";
    weightInput.value = "";
    lengthInput.value = "";
    colorInput.value = "#000000";
    breedInput.value = "Select Breed";
    vaccinatedInput.checked = false;
    dewormedInput.checked = false;
    sterilizedInput.checked = false;
  }
  const validate = valiDate(petData);
  if (validate) {
    petArr.push(petData);
    saveToStorage("petArr", petArr); // Cập nhật vào localStorage
    ClearInput();
    renderTableData(petArr);
  }
});
// Hàm renderPetList để hiện thị danh sách thú cưng
//   renderPetList() = Hàm để cập nhật giao diện bảng.
// Nó duyệt petArr và tạo dòng <tr> mới cho từng thú cưng.
function renderTableData(petArr) {
  const tableBodyEl = document.getElementById("tbody");
  tableBodyEl.innerHTML = ""; // Xóa bảng cũ
  petArr.forEach(function (pet) {
    console.log("🐶 Render pet:", pet.name, "BMI:", pet.bmi);
    console.log("🐶 Render pet:", pet.type, "BMI:", pet.bmi);
    const row = document.createElement("tr");
    row.innerHTML = `
      <th scope="row">${pet.id}</th>
      <td>${pet.name}</td>
      <td>${pet.age}</td>
      <td>${pet.type}</td>
      <td>${pet.weight} kg</td>
      <td>${pet.length} cm</td>
      <td>${pet.breed}</td>
      <td><i class="bi bi-square-fill" style="color: ${pet.color}"></i></td>
      <td><i class="bi ${
        pet.vaccinated ? "bi-check-circle-fill" : "bi-x-circle-fill"
      }"></i></td>
      <td><i class="bi ${
        pet.dewormed ? "bi-check-circle-fill" : "bi-x-circle-fill"
      }"></i></td>
      <td><i class="bi ${
        pet.sterilized ? "bi-check-circle-fill" : "bi-x-circle-fill"
      }"></i></td>
      <td>${pet.bmi}</td>
      <td>${pet.date}</td>
      <td><button type="button" class="btn btn-danger" onclick="deletePet('${
        pet.id
      }')">Delete</button></td>
    `;
    tableBodyEl.appendChild(row);
  });
}
//Xóa một thú cưng
function deletePet(petId) {
  const isConfirmed = confirm("Are you sure?");
  if (isConfirmed) {
    // Tìm vị trí thú cưng trong mảng
    const index = petArr.findIndex((pet) => pet.id === petId);

    if (index !== -1) {
      // Xóa khỏi mảng
      // Cú pháp: array.splice(vị_trí, số_lượng_phần_tử_cần_xóa)
      petArr.splice(index, 1);
      saveToStorage("petArr", petArr); // Cập nhật vào localStorage
      // Cập nhật lại bảng
      renderTableData(petArr);
    }
  }
}

// Hàm lọc thú cưng
let healthyCheck = false;
// nút "Healthy Check"
const healthyBtn = document.getElementById("healthy-btn");

healthyBtn.addEventListener("click", function () {
  healthyCheck = !healthyCheck; // Đảo ngược trạng thái

  if (healthyCheck) {
    // Lọc danh sách thú cưng khỏe mạnh
    const healthyPetArr = petArr.filter((pet) => {
      return pet.vaccinated && pet.dewormed && pet.sterilized;
    });

    renderTableData(healthyPetArr);
    healthyBtn.textContent = "Show All Pet";
  } else {
    renderTableData(petArr); // Hiển thị tất cả
    healthyBtn.textContent = "Show Healthy Pet";
  }
});

//  tính BMI

bmiBtn.addEventListener("click", function () {
  petArr.forEach(function (pet) {
    if (pet.type === "Dog") {
      pet.bmi = ((pet.weight * 703) / pet.length ** 2).toFixed(2);
    } else if (pet.type === "Cat") {
      pet.bmi = ((pet.weight * 886) / pet.length ** 2).toFixed(2);
    }
  });
  saveToStorage("petArr", petArr); // Cập nhật lại sau khi tính BMI
  renderTableData(petArr);
});
renderTableData(petArr);
