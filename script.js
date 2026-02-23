/***********************
  ADD / EDIT PROFILE
************************/
const form = document.getElementById("profileForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const group = document.getElementById("group").value;
    const dob = document.getElementById("dob").value;

    if (!name) {
      alert("Name is required");
      return;
    }

    let profiles = JSON.parse(localStorage.getItem("profiles")) || [];

    const editId = form.dataset.editId;

    if (editId) {
      // EDIT
      profiles = profiles.map(p =>
        p.id == editId
          ? { id: p.id, name, phone, email, group, dob }
          : p
      );
      delete form.dataset.editId;
    } else {
      // ADD
      profiles.push({
        id: Date.now(),
        name,
        phone,
        email,
        group,
        dob
      });
    }

    localStorage.setItem("profiles", JSON.stringify(profiles));
    form.reset();
    alert("Profile saved successfully ✅");
  });
}

/***********************
  DISPLAY + SEARCH
************************/
const container = document.getElementById("profilesContainer");
const searchBar = document.getElementById("searchBar");

if (container) {
  let profiles = JSON.parse(localStorage.getItem("profiles")) || [];

  function displayProfiles(data) {
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML =
        "<p class='text-center text-white col-span-full'>No profiles found</p>";
      return;
    }

    data.forEach(profile => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-xl shadow p-4 space-y-2";

      card.innerHTML = `
        <h3 class="text-lg font-bold">${profile.name}</h3>
        <p>📞 ${profile.phone}</p>
        <p>✉️ ${profile.email}</p>
        <p>🎂 DOB: ${profile.dob}</p>
        <p class="text-sm text-gray-500">Group: ${profile.group}</p>

        <div class="flex gap-2 pt-2">
          <button onclick="editProfile(${profile.id})"
            class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
            Edit
          </button>
          <button onclick="deleteProfile(${profile.id})"
            class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">
            Delete
          </button>
        </div>
      `;

      container.appendChild(card);
    });
  }

  searchBar.addEventListener("input", performSearch);

  searchBar.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch();
    }
  });
  
  function performSearch() {
  const searchText = searchBar.value.toLowerCase().trim();

  const filtered = profiles.filter(profile =>
    profile.name &&
    profile.name.toLowerCase().includes(searchText)
  );

  displayProfiles(filtered);
}

searchBar.addEventListener("input", performSearch);

  displayProfiles(profiles);

  /***********************
    DELETE
  ************************/
  window.deleteProfile = function (id) {
    if (!confirm("Delete this profile?")) return;

    profiles = profiles.filter(p => p.id !== id);
    localStorage.setItem("profiles", JSON.stringify(profiles));
    displayProfiles(profiles);
  };

  /***********************
    EDIT
  ************************/
  window.editProfile = function (id) {
    const profile = profiles.find(p => p.id === id);
    localStorage.setItem("editProfile", JSON.stringify(profile));
    window.location.href = "index.html";
  };
}

/***********************
  LOAD EDIT DATA
************************/
const editData = JSON.parse(localStorage.getItem("editProfile"));
if (editData && form) {
  document.getElementById("name").value = editData.name;
  document.getElementById("phone").value = editData.phone;
  document.getElementById("email").value = editData.email;
  document.getElementById("group").value = editData.group;
  document.getElementById("dob").value = editData.dob;

  form.dataset.editId = editData.id;
  localStorage.removeItem("editProfile");
}