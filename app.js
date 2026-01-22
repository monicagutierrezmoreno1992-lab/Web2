// Navegación entre secciones
const sidebarItems = document.querySelectorAll(".sidebar-item");
const sectionViews = document.querySelectorAll(".section-view");
const sectionTitle = document.getElementById("sectionTitle");
const sectionSubtitle = document.getElementById("sectionSubtitle");

const sectionMeta = {
  clientes: {
    title: "Clientes",
    subtitle: "Gestión de clientes y proyectos activos."
  },
  plantillas: {
    title: "Plantillas",
    subtitle: "Estructura base para tu trabajo como consultora."
  },
  herramientas: {
    title: "Herramientas",
    subtitle: "Catálogo de herramientas que puedes recomendar o usar."
  },
  documentos: {
    title: "Documentos",
    subtitle: "Estructura de documentos clave para tu negocio."
  },
  seguimientos: {
    title: "Seguimientos",
    subtitle: "Próximos pasos y recordatorios por cliente."
  },
  facturacion: {
    title: "Facturación",
    subtitle: "Calculadora de facturas y presupuestos."
  },
  tareas: {
    title: "Tareas",
    subtitle: "Tareas internas y de negocio."
  },
  contenido: {
    title: "Contenido",
    subtitle: "Ideas, calendario editorial y mensajes clave."
  },
  estrategia: {
    title: "Estrategia",
    subtitle: "Objetivos, roadmap y visión."
  },
  configuracion: {
    title: "Configuración",
    subtitle: "Ajustes generales del panel."
  }
};

sidebarItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const section = btn.getAttribute("data-section");

    sidebarItems.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    sectionViews.forEach((view) => view.classList.add("hidden"));
    const target = document.getElementById(`view-${section}`);
    if (target) target.classList.remove("hidden");

    if (sectionMeta[section]) {
      sectionTitle.textContent = sectionMeta[section].title;
      sectionSubtitle.textContent = sectionMeta[section].subtitle;
    }
  });
});

// Modo consultora (solo cambia un estado visual simple por ahora)
const consultantModeToggle = document.getElementById("consultantMode");
consultantModeToggle.addEventListener("change", () => {
  document.body.dataset.consultantMode = consultantModeToggle.checked ? "on" : "off";
});

// Buscador global (simple: resalta texto en tablas/listas)
const globalSearch = document.getElementById("globalSearch");
globalSearch.addEventListener("input", () => {
  const query = globalSearch.value.toLowerCase().trim();
  const main = document.querySelector(".main-content");
  const textNodes = main.querySelectorAll("td, li, p, h3, h4");

  textNodes.forEach((node) => {
    const original = node.textContent;
    node.innerHTML = original; // reset
    if (!query) return;
    const lower = original.toLowerCase();
    const index = lower.indexOf(query);
    if (index !== -1) {
      const before = original.slice(0, index);
      const match = original.slice(index, index + query.length);
      const after = original.slice(index + query.length);
      node.innerHTML = `${before}<mark>${match}</mark>${after}`;
    }
  });
});

// Calculadora de facturas
const calcInvoiceBtn = document.getElementById("calcInvoice");
if (calcInvoiceBtn) {
  calcInvoiceBtn.addEventListener("click", () => {
    const hours = parseFloat(document.getElementById("hours").value) || 0;
    const rate = parseFloat(document.getElementById("rate").value) || 0;
    const extra = parseFloat(document.getElementById("extra").value) || 0;
    const iva = parseFloat(document.getElementById("iva").value) || 0;
    const ret = parseFloat(document.getElementById("retencion").value) || 0;

    const base = hours * rate + extra;
    const ivaAmount = (base * iva) / 100;
    const retAmount = (base * ret) / 100;
    const total = base + ivaAmount - retAmount;

    document.getElementById("baseAmount").textContent = base.toFixed(2) + " €";
    document.getElementById("ivaAmount").textContent = ivaAmount.toFixed(2) + " €";
    document.getElementById("retAmount").textContent = retAmount.toFixed(2) + " €";
    document.getElementById("totalAmount").textContent = total.toFixed(2) + " €";
  });
}

// Calculadora de presupuestos
const calcQuoteBtn = document.getElementById("calcQuote");
if (calcQuoteBtn) {
  calcQuoteBtn.addEventListener("click", () => {
    const servicesText = document.getElementById("quoteServices").value || "Servicios definidos en la propuesta.";
    const amount = parseFloat(document.getElementById("quoteAmount").value) || 0;
    const iva = parseFloat(document.getElementById("quoteIva").value) || 0;

    const ivaAmount = (amount * iva) / 100;
    const total = amount + ivaAmount;

    document.getElementById("quoteServicesText").textContent = servicesText;
    document.getElementById("quoteBase").textContent = amount.toFixed(2) + " €";
    document.getElementById("quoteIvaAmount").textContent = ivaAmount.toFixed(2) + " €";
    document.getElementById("quoteTotal").textContent = total.toFixed(2) + " €";
  });
}

// Tareas: añadir tarea rápida (en memoria)
const addTaskBtn = document.getElementById("addTask");
if (addTaskBtn) {
  addTaskBtn.addEventListener("click", () => {
    const textInput = document.getElementById("taskText");
    const prioritySelect = document.getElementById("taskPriority");
    const list = document.getElementById("taskList");

    const text = textInput.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.className = "task-item";

    const spanText = document.createElement("span");
    spanText.textContent = text;

    const spanTag = document.createElement("span");
    spanTag.classList.add("task-tag");
    const priority = prioritySelect.value;
    if (priority === "Alta") spanTag.classList.add("task-high");
    if (priority === "Media") spanTag.classList.add("task-medium");
    if (priority === "Baja") spanTag.classList.add("task-low");
    spanTag.textContent = priority;

    li.appendChild(spanText);
    li.appendChild(spanTag);
    list.appendChild(li);

    textInput.value = "";
    prioritySelect.value = "Media";
  });
}
