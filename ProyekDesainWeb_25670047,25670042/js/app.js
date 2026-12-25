(() => {
  const databases = {
    mahasiswa: {
      label: "Data Mahasiswa",
      primary: true,
      icon: "assets/mahasiswa.webp",
      desc: "Data induk mahasiswa aktif, NIM, program studi, dan semester.",
      columns: ["NIM", "Nama", "Program Studi", "Semester", "Email"],
      rows: [
        ["2501001", "Nadia Putri", "Teknik Informatika", "3", "nadia@upgris.ac.id"],
        ["2501002", "Rizky Pratama", "Teknik Informatika", "3", "rizky@upgris.ac.id"],
        ["2501003", "Aulia Rahma", "Sistem Informasi", "5", "aulia@upgris.ac.id"],
      ],
    },
    dosen: {
      label: "Data Dosen",
      primary: true,
      icon: "assets/dosen.png",
      desc: "Data dosen pengampu, NIDN, pendidikan terakhir, dan bidang keahlian.",
      columns: ["NIDN", "Nama Dosen", "Pendidikan", "Fakultas", "Email"],
      rows: [
        ["0612058001", "Dr. Hendra Wijaya", "S3", "FTI", "hendra@upgris.ac.id"],
        ["0618098502", "Siti Rahmawati, M.Kom", "S2", "FTI", "siti@upgris.ac.id"],
      ],
    },
    mata_kuliah: {
      label: "Mata Kuliah",
      columns: ["Kode", "Nama Mata Kuliah", "SKS", "Semester"],
      rows: [
        ["MK-101", "Desain Web", "3", "3"],
        ["MK-204", "Basis Data", "3", "3"],
        ["MK-302", "Rekayasa Perangkat Lunak", "3", "5"],
      ],
    },
    kelas: {
      label: "Kelas / Rombel",
      columns: ["Kode Kelas", "Mata Kuliah", "Dosen Pengampu", "Ruang"],
      rows: [
        ["TI-3A", "Desain Web", "Dr. Hendra Wijaya", "Lab 2"],
        ["TI-3B", "Basis Data", "Siti Rahmawati, M.Kom", "R.304"],
      ],
    },
    krs: {
      label: "KRS / Peserta",
      columns: ["NIM", "Mahasiswa", "Kelas", "Status KRS"],
      rows: [
        ["2501001", "Nadia Putri", "TI-3A", "Disetujui"],
        ["2501002", "Rizky Pratama", "TI-3A", "Disetujui"],
        ["2501003", "Aulia Rahma", "TI-3B", "Menunggu"],
      ],
    },
    materi: {
      label: "Materi",
      columns: ["ID", "Judul Materi", "Kelas", "Format"],
      rows: [
        ["MAT-01", "Layout Grid Bootstrap 5", "TI-3A", "PDF"],
        ["MAT-02", "Normalisasi & ERD", "TI-3B", "Slide"],
      ],
    },
    tugas: {
      label: "Tugas & Ujian",
      columns: ["ID", "Judul", "Kelas", "Tenggat"],
      rows: [
        ["TGS-01", "Proyek Akhir Desain Web", "TI-3A", "2026-12-28"],
        ["UJN-01", "Kuis Relasi Tabel", "TI-3B", "2026-12-26"],
      ],
    },
  };

  const reportMahasiswa = [
    ["2501001", "Nadia Putri", "TI-3A · Desain Web", "Disetujui", "Sudah Mengumpulkan"],
    ["2501002", "Rizky Pratama", "TI-3A · Desain Web", "Disetujui", "Belum Mengumpulkan"],
    ["2501003", "Aulia Rahma", "TI-3B · Basis Data", "Menunggu", "Sudah Mengumpulkan"],
  ];

  const reportDosen = [
    ["0612058001", "Dr. Hendra Wijaya", "S3", "Desain Web (TI-3A)"],
    ["0618098502", "Siti Rahmawati, M.Kom", "S2", "Basis Data (TI-3B)"],
  ];

  let activeDbKey = "mahasiswa";
  let currentFilter = "";
  let modalMode = null;
  let editingRowIndex = null;

  const primaryDbCards = document.getElementById("primaryDbCards");
  const secondaryDbCards = document.getElementById("secondaryDbCards");
  const titleEl = document.getElementById("title");
  const badgeEl = document.getElementById("activeDbBadge");
  const tableActionsEl = document.getElementById("tableActions");
  const tableWrapper = document.getElementById("dataTableWrapper");
  const reportMahasiswaWrapper = document.getElementById("reportMahasiswaWrapper");
  const reportDosenWrapper = document.getElementById("reportDosenWrapper");

  const form = document.getElementById("registrationForm");
  const roleSelect = document.getElementById("roleSelect");
  const formTitle = document.getElementById("formTitle");
  const identityLabel = document.getElementById("identityLabel");
  const fullNameInput = document.getElementById("fullName");
  const identityInput = document.getElementById("identityNumber");
  const phoneInput = document.getElementById("phoneInput");
  const emailInput = document.getElementById("emailInput");
  const emailFeedback = document.getElementById("emailFeedback");
  const educationWrapper = document.getElementById("educationWrapper");
  const lastEducationSelect = document.getElementById("lastEducation");
  const termsCheck = document.getElementById("termsCheck");

  const modalEl = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const bsModal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;

  const toastEl = document.getElementById("toast");
  const toastBody = document.getElementById("toastBody");
  const bsToast = toastEl && window.bootstrap ? new bootstrap.Toast(toastEl, { delay: 3200 }) : null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    if (!toastEl || !toastBody) return;
    toastBody.textContent = message;
    bsToast ? bsToast.show() : toastEl.classList.add("show");
  }

  function isCrudEnabled(key) {
    return key !== "mahasiswa" && key !== "dosen";
  }

  function renderDbSelectors() {
    if (primaryDbCards) {
      primaryDbCards.innerHTML = ["mahasiswa", "dosen"]
        .map((key) => {
          const db = databases[key];
          return `
            <div class="col-md-6">
              <div class="card rk-db-card shadow-sm h-100 ${activeDbKey === key ? "active" : ""}" data-db="${key}">
                <div class="card-body d-flex align-items-center gap-3 p-4">
                  <img src="${db.icon}" alt="${escapeHtml(db.label)}" class="rk-db-primary-icon flex-shrink-0" />
                  <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-center">
                      <h3 class="h5 fw-bold text-primary mb-1">${escapeHtml(db.label)}</h3>
                      <span class="badge bg-primary">${db.rows.length}</span>
                    </div>
                    <p class="small text-muted mb-0">${escapeHtml(db.desc)}</p>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    if (secondaryDbCards) {
      const otherKeys = ["mata_kuliah", "kelas", "krs", "materi", "tugas"];
      secondaryDbCards.innerHTML = otherKeys
        .map((key) => {
          const db = databases[key];
          return `
            <div class="col-6 col-md-4 col-lg">
              <div class="card rk-db-card shadow-sm h-100 ${activeDbKey === key ? "active" : ""}" data-db="${key}">
                <div class="card-body text-center py-3 px-2">
                  <div class="small fw-semibold text-primary">${escapeHtml(db.label)}</div>
                  <div class="fs-5 fw-bold mt-1">${db.rows.length}</div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderTableActions(db) {
    if (!tableActionsEl) return;

    if (!isCrudEnabled(activeDbKey)) {
      tableActionsEl.innerHTML = "";
      return;
    }

    const namaData = escapeHtml(db.label);
    tableActionsEl.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addDbBtn">Tambah ${namaData}</button>
      <button type="button" class="btn btn-outline-danger btn-sm" id="deleteDbBtn">Hapus ${namaData}</button>
    `;
  }

  function renderTable() {
    const db = databases[activeDbKey];
    if (!db || !tableWrapper) return;

    const crudAllowed = isCrudEnabled(activeDbKey);
    const query = currentFilter.trim().toLowerCase();
    const matchedEntries = db.rows
      .map((row, index) => ({ row, index }))
      .filter(({ row }) => (!query ? true : row.some((cell) => String(cell).toLowerCase().includes(query))));

    if (titleEl) titleEl.textContent = db.label;
    if (badgeEl) {
      badgeEl.textContent = query
        ? `${matchedEntries.length} dari ${db.rows.length} data`
        : `${db.rows.length} data`;
    }

    renderTableActions(db);

    const headHtml =
      db.columns.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("") +
      (crudAllowed ? `<th scope="col" class="text-end">Aksi</th>` : "");

    const colSpan = db.columns.length + (crudAllowed ? 1 : 0);
    const bodyHtml = matchedEntries.length
      ? matchedEntries
          .map(({ row, index }) => {
            const cells = row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("");
            const actionCell = crudAllowed
              ? `<td class="text-end text-nowrap">
                   <button type="button" class="btn btn-outline-primary btn-sm" data-edit-row="${index}">Edit</button>
                 </td>`
              : "";
            return `<tr>${cells}${actionCell}</tr>`;
          })
          .join("")
      : `<tr><td colspan="${colSpan}" class="text-center text-muted py-4">Data tidak ditemukan.</td></tr>`;

    tableWrapper.innerHTML = `
      <table class="table table-hover align-middle mb-0">
        <thead class="table-primary"><tr>${headHtml}</tr></thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    `;
  }

  function renderReports() {
    if (reportMahasiswaWrapper) {
      reportMahasiswaWrapper.innerHTML = `
        <table class="table table-striped align-middle mb-0">
          <thead class="table-light">
            <tr><th>NIM</th><th>Nama Mahasiswa</th><th>Kelas / KRS</th><th>Status KRS</th><th>Pengumpulan</th></tr>
          </thead>
          <tbody>
            ${reportMahasiswa
              .map(
                (r) => `
                <tr>
                  <td>${escapeHtml(r[0])}</td>
                  <td>${escapeHtml(r[1])}</td>
                  <td>${escapeHtml(r[2])}</td>
                  <td><span class="badge ${r[3] === "Disetujui" ? "bg-success" : "bg-warning text-dark"}">${escapeHtml(r[3])}</span></td>
                  <td><span class="badge ${r[4].includes("Sudah") ? "bg-primary" : "bg-secondary"}">${escapeHtml(r[4])}</span></td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
    }

    if (reportDosenWrapper) {
      reportDosenWrapper.innerHTML = `
        <table class="table table-striped align-middle mb-0">
          <thead class="table-light">
            <tr><th>NIDN</th><th>Nama Dosen</th><th>Pendidikan</th><th>Mata Kuliah Diampu</th></tr>
          </thead>
          <tbody>
            ${reportDosen
              .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      `;
    }
  }

  function openCrudFormModal(mode, rowIndex = null) {
    const db = databases[activeDbKey];
    if (!db || !modalTitle || !modalBody || !bsModal) return;

    modalMode = mode;
    editingRowIndex = rowIndex;

    const existingRow = mode === "edit" && rowIndex !== null ? db.rows[rowIndex] : [];
    modalTitle.textContent = mode === "edit" ? `Edit ${db.label}` : `Tambah ${db.label}`;

    const inputsHtml = db.columns
      .map((col, i) => {
        const val = existingRow[i] ?? "";
        return `
          <div class="mb-3">
            <label class="form-label fw-semibold" for="crudField_${i}">${escapeHtml(col)}</label>
            <input
              type="text"
              class="form-control"
              id="crudField_${i}"
              name="field_${i}"
              value="${escapeHtml(val)}"
              required
            />
          </div>
        `;
      })
      .join("");

    modalBody.innerHTML = `
      <form id="crudRowForm">
        ${inputsHtml}
        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
          <button type="submit" class="btn btn-primary">${mode === "edit" ? "Simpan Perubahan" : "Simpan Data"}</button>
        </div>
      </form>
    `;
    bsModal.show();
  }

  function openDeleteDbModal() {
    const db = databases[activeDbKey];
    if (!db || !modalTitle || !modalBody || !bsModal) return;

    modalMode = "delete";
    modalTitle.textContent = `Hapus ${db.label}`;
    modalBody.innerHTML = `
      <p class="mb-3">Pilih baris pada <strong>${escapeHtml(db.label)}</strong> yang ingin dihapus, atau kosongkan semua baris.</p>
      <form id="crudDeleteForm">
        <div class="mb-3">
          <label class="form-label fw-semibold" for="deleteTarget">Target Penghapusan</label>
          <select class="form-select" id="deleteTarget">
            ${
              db.rows.length
                ? db.rows
                    .map(
                      (row, idx) =>
                        `<option value="${idx}">Baris ${idx + 1}: ${escapeHtml(row.join(" · "))}</option>`
                    )
                    .join("")
                : `<option value="" disabled selected>Tabel sudah kosong</option>`
            }
            <option value="__ALL__">Hapus semua baris (${db.rows.length} data)</option>
          </select>
        </div>
        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
          <button type="submit" class="btn btn-danger">Hapus ${escapeHtml(db.label)}</button>
        </div>
      </form>
    `;
    bsModal.show();
  }

  function syncRoleForm(role, scrollToForm = false) {
    const isDosen = role === "dosen";
    if (roleSelect) roleSelect.value = isDosen ? "dosen" : "mahasiswa";
    if (identityLabel) identityLabel.textContent = isDosen ? "NIDN / NIP" : "NIM";
    if (formTitle) {
      formTitle.textContent = isDosen
        ? "Formulir Pendaftaran Dosen"
        : "Formulir Pendaftaran Mahasiswa";
    }

    if (educationWrapper && lastEducationSelect) {
      educationWrapper.classList.toggle("d-none", !isDosen);
      lastEducationSelect.required = isDosen;
      if (!isDosen) lastEducationSelect.value = "";
    }

    if (scrollToForm) {
      document.getElementById("formulir")?.scrollIntoView({ behavior: "smooth" });
      fullNameInput?.focus();
    }
  }

  phoneInput?.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "");
  });

  emailInput?.addEventListener("input", () => {
    const val = emailInput.value.trim();
    if (val && !val.includes("@")) {
      emailInput.setCustomValidity("Email wajib menggunakan tanda @");
      if (emailFeedback) emailFeedback.textContent = "Email wajib menggunakan tanda @.";
    } else {
      emailInput.setCustomValidity("");
    }
  });

  document.addEventListener("click", (event) => {
    const dbCard = event.target.closest("[data-db]");
    if (dbCard) {
      activeDbKey = dbCard.dataset.db;
      currentFilter = "";
      renderDbSelectors();
      renderTable();
      return;
    }

    const editBtn = event.target.closest("[data-edit-row]");
    if (editBtn && isCrudEnabled(activeDbKey)) {
      openCrudFormModal("edit", Number(editBtn.dataset.editRow));
      return;
    }

    if (event.target.closest("#addDbBtn") && isCrudEnabled(activeDbKey)) {
      openCrudFormModal("add");
      return;
    }

    if (event.target.closest("#deleteDbBtn") && isCrudEnabled(activeDbKey)) {
      openDeleteDbModal();
      return;
    }

    const roleTrigger = event.target.closest("[data-role]");
    if (roleTrigger) {
      event.preventDefault();
      syncRoleForm(roleTrigger.dataset.role, true);
    }
  });

  roleSelect?.addEventListener("change", () => syncRoleForm(roleSelect.value, false));

  document.getElementById("searchButton")?.addEventListener("click", () => {
    if (!modalTitle || !modalBody || !bsModal) return;
    modalMode = "search";
    modalTitle.textContent = `Cari di ${databases[activeDbKey].label}`;
    modalBody.innerHTML = `
      <form id="tableFilterForm" class="d-flex gap-2">
        <input type="search" class="form-control" id="filterKeyword" value="${escapeHtml(currentFilter)}" placeholder="Ketik kata kunci..." />
        <button type="submit" class="btn btn-primary">Cari</button>
      </form>
    `;
    bsModal.show();
  });

  modalBody?.addEventListener("submit", (e) => {
    const db = databases[activeDbKey];
    if (!db) return;

    if (e.target.id === "tableFilterForm") {
      e.preventDefault();
      const input = document.getElementById("filterKeyword");
      currentFilter = input ? input.value : "";
      renderTable();
      bsModal?.hide();
      document.getElementById("data")?.scrollIntoView({ behavior: "smooth" });
      showToast(currentFilter ? `Menampilkan hasil untuk "${currentFilter}"` : "Filter direset.");
      return;
    }

    if (e.target.id === "crudRowForm" && isCrudEnabled(activeDbKey)) {
      e.preventDefault();
      const newRow = db.columns.map((_, i) => {
        const el = document.getElementById(`crudField_${i}`);
        return el ? el.value.trim() : "";
      });

      if (modalMode === "edit" && editingRowIndex !== null) {
        db.rows[editingRowIndex] = newRow;
        showToast(`Data ${db.label} berhasil diperbarui.`);
      } else {
        db.rows.push(newRow);
        showToast(`Data baru ditambahkan ke ${db.label}.`);
      }

      renderDbSelectors();
      renderTable();
      bsModal?.hide();
      return;
    }

    if (e.target.id === "crudDeleteForm" && isCrudEnabled(activeDbKey)) {
      e.preventDefault();
      const selectEl = document.getElementById("deleteTarget");
      const val = selectEl ? selectEl.value : "";

      if (val === "__ALL__") {
        db.rows = [];
        showToast(`Semua data ${db.label} berhasil dihapus.`);
      } else if (val !== "") {
        const idx = Number(val);
        if (!Number.isNaN(idx) && db.rows[idx]) {
          db.rows.splice(idx, 1);
          showToast(`1 data pada ${db.label} berhasil dihapus.`);
        }
      }

      renderDbSelectors();
      renderTable();
      bsModal?.hide();
    }
  });

  document.getElementById("profile")?.addEventListener("click", () => {
    if (!modalTitle || !modalBody || !bsModal) return;
    modalTitle.textContent = "Profil Administrator";
    modalBody.innerHTML = `
      <p class="mb-1"><strong>Nama:</strong> Admin RuangKelas</p>
      <p class="mb-0 text-muted">Status: Sesi lokal aktif</p>
    `;
    bsModal.show();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailVal = emailInput.value.trim();
    if (!emailVal.includes("@")) {
      emailInput.setCustomValidity("Email wajib menggunakan tanda @");
    } else {
      emailInput.setCustomValidity("");
    }

    form.classList.add("was-validated");
    if (!form.checkValidity() || !termsCheck.checked) {
      showToast("Periksa kembali isian formulir dan centang persetujuan S&K.");
      return;
    }

    const role = roleSelect.value;
    const fullName = fullNameInput.value.trim();
    const identity = identityInput.value.trim();

    if (role === "dosen") {
      databases.dosen.rows.push([
        identity,
        fullName,
        lastEducationSelect.value,
        "FTI",
        emailVal,
      ]);
      reportDosen.push([
        identity,
        fullName,
        lastEducationSelect.value,
        "Belum Ditentukan",
      ]);
      activeDbKey = "dosen";
    } else {
      databases.mahasiswa.rows.push([
        identity,
        fullName,
        "Teknik Informatika",
        "1",
        emailVal,
      ]);
      reportMahasiswa.push([
        identity,
        fullName,
        "Belum Diambil",
        "Menunggu",
        "Belum Mengumpulkan",
      ]);
      activeDbKey = "mahasiswa";
    }

    renderDbSelectors();
    renderTable();
    renderReports();
    form.reset();
    form.classList.remove("was-validated");
    syncRoleForm(role, false);
    showToast(`Pendaftaran ${role} atas nama ${fullName} berhasil disimpan.`);
  });

  syncRoleForm("mahasiswa", false);
  renderDbSelectors();
  renderTable();
  renderReports();
})();