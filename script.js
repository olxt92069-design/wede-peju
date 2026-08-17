const defaultTransactions=[
{type:"withdraw",method:"DANA Ewallet",date:"2026-08-16T12:57:21",amount:1580000,status:"Berhasil"},
{type:"withdraw",method:"GoPay",date:"2026-08-14T18:21:43",amount:750000,status:"Berhasil"},
{type:"withdraw",method:"OVO",date:"2026-08-11T10:14:32",amount:500000,status:"Pending"},
{type:"withdraw",method:"DANA Ewallet",date:"2026-08-05T15:42:19",amount:1250000,status:"Berhasil"},
{type:"withdraw",method:"ShopeePay",date:"2026-07-29T09:30:11",amount:300000,status:"Gagal"},
{type:"withdraw",method:"DANA Ewallet",date:"2026-07-18T21:05:44",amount:900000,status:"Berhasil"},
{type:"withdraw",method:"GoPay",date:"2026-07-02T13:17:08",amount:450000,status:"Berhasil"},
{type:"deposit",method:"DANA Ewallet",date:"2026-08-15T11:22:40",amount:2000000,status:"Berhasil"},
{type:"transfer",method:"Bank BCA",date:"2026-08-10T16:10:25",amount:1000000,status:"Pending"}];

const KEY="dummy_transactions_v2";
function getTransactions(){try{const x=localStorage.getItem(KEY);return x?JSON.parse(x):defaultTransactions.map(x=>({...x}))}catch{return defaultTransactions.map(x=>({...x}))}}
function saveTransactions(x){localStorage.setItem(KEY,JSON.stringify(x))}
let transactions=getTransactions(),typeFilter="withdraw",dateFilter="60",statusFilter="all";
const list=document.getElementById("transactionList"),empty=document.getElementById("emptyState");
function rupiah(n){return new Intl.NumberFormat("id-ID",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n)||0)}
function dateText(s){const d=new Date(s);return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}:${String(d.getSeconds()).padStart(2,"0")}`}
function esc(v){return String(v).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function cls(s){return s==="Berhasil"?"success":s==="Pending"?"pending":"failed"}
function render(){list.innerHTML="";const now=new Date("2026-08-17T23:00:00");let data=transactions.filter(t=>{if(typeFilter!=="all"&&t.type!==typeFilter)return false;if(statusFilter!=="all"&&t.status!==statusFilter)return false;if(dateFilter!=="all"){let days=(now-new Date(t.date))/86400000;if(days>Number(dateFilter))return false}return true}).sort((a,b)=>new Date(b.date)-new Date(a.date));if(!data.length){list.innerHTML='<div class="no-data">Tidak ada transaksi</div>';empty.classList.add("hidden");return}data.forEach((t,i)=>{const c=cls(t.status),el=document.createElement("div");el.className="transaction-item";el.style.animationDelay=`${i*.03}s`;el.innerHTML=`<div class="transaction-left"><div class="payment-method">${esc(t.method)}</div><div class="transaction-date">${dateText(t.date)}</div></div><div class="transaction-right"><div class="transaction-amount ${c}">+${rupiah(t.amount)}</div><div class="transaction-status ${c}">${esc(t.status)}</div></div>`;list.appendChild(el)});empty.classList.remove("hidden")}
function close(except){document.querySelectorAll(".dropdown-wrapper").forEach(w=>{if(w!==except)w.classList.remove("active")})}
document.querySelectorAll(".dropdown-button").forEach(b=>b.onclick=e=>{e.stopPropagation();const w=b.parentElement,a=w.classList.contains("active");close(w);if(!a)w.classList.add("active")});
document.querySelectorAll("#transactionTypeMenu button").forEach(b=>b.onclick=e=>{e.stopPropagation();typeFilter=b.dataset.value;document.getElementById("transactionTypeText").textContent={withdraw:"Withdraw",deposit:"Deposit",transfer:"Transfer"}[typeFilter];close();render()});
document.querySelectorAll("#dateFilterMenu button").forEach(b=>b.onclick=e=>{e.stopPropagation();dateFilter=b.dataset.value;document.getElementById("dateFilterText").textContent={"7":"7 Hari Terakhir","30":"30 Hari Terakhir","60":"60 Hari Terakh",all:"Semua"}[dateFilter];close();render()});
document.querySelectorAll("#statusFilterMenu button").forEach(b=>b.onclick=e=>{e.stopPropagation();statusFilter=b.dataset.value;document.getElementById("statusFilterText").textContent={all:"Semua Status",Berhasil:"Berhasil",Pending:"Pending",Gagal:"Gagal"}[statusFilter];close();render()});
document.addEventListener("click",()=>close());
document.querySelector(".back-button").onclick=()=>{if(history.length>1)history.back()};
document.querySelector(".support-button").onclick=()=>alert("Customer Service");
render();
/* ================= ADMIN DUMMY MODE ================= */
(function(){
  const params = new URLSearchParams(location.search);
  if (params.get("admin") !== "1") return;

  const overlay = document.getElementById("adminOverlay");
  overlay.classList.add("show");

  const adminItems = document.getElementById("adminItems");
  const editor = document.getElementById("adminEditor");
  let editIndex = null;

  function statusClass(s){
    return s === "Berhasil" ? "admin-ok" : s === "Pending" ? "admin-wait" : "admin-bad";
  }

  function localDateValue(s){
    const d = new Date(s);
    const p = n => String(n).padStart(2,"0");
    return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  function adminRender(){
    adminItems.innerHTML = "";
    if (!transactions.length) {
      adminItems.innerHTML = '<div class="admin-empty">Belum ada transaksi.</div>';
      return;
    }
    transactions.forEach((t,i)=>{
      const card = document.createElement("div");
      card.className = "admin-card";
      card.innerHTML = `
        <div class="admin-card-head">
          <div>
            <div class="admin-name">${esc(t.method)} — Rp ${Number(t.amount).toLocaleString("id-ID")}</div>
            <div class="admin-meta">${esc(t.type)} · ${esc(t.date.replace("T"," "))}</div>
          </div>
          <span class="admin-badge ${statusClass(t.status)}">${esc(t.status)}</span>
        </div>
        <div class="admin-card-actions">
          <button class="admin-btn" data-edit="${i}">Edit</button>
          <button class="admin-btn admin-danger" data-delete="${i}">Hapus</button>
        </div>`;
      adminItems.appendChild(card);
    });
  }

  function openEditor(i){
    editIndex = i;
    const t = i < 0
      ? {type:"withdraw",method:"DANA Ewallet",date:new Date().toISOString().slice(0,19),amount:0,status:"Pending"}
      : transactions[i];

    editor.innerHTML = `
      <div class="admin-form">
        <strong>${i < 0 ? "Tambah" : "Edit"} Transaksi Dummy</strong>
        <div class="admin-grid">
          <div class="admin-field">
            <label>Tipe</label>
            <select id="afType">
              <option value="withdraw">Withdraw</option>
              <option value="deposit">Deposit</option>
              <option value="transfer">Transfer</option>
            </select>
          </div>
          <div class="admin-field">
            <label>Status</label>
            <select id="afStatus">
              <option>Berhasil</option><option>Pending</option><option>Gagal</option>
            </select>
          </div>
          <div class="admin-field admin-full">
            <label>Payment Method</label>
            <input id="afMethod" type="text">
          </div>
          <div class="admin-field">
            <label>Jumlah</label>
            <input id="afAmount" type="number" min="0" step="0.01">
          </div>
          <div class="admin-field">
            <label>Tanggal & Jam</label>
            <input id="afDate" type="datetime-local" step="1">
          </div>
        </div>
        <div class="admin-form-actions">
          <button class="admin-btn admin-primary" id="afSave">Simpan</button>
          <button class="admin-btn" id="afCancel">Batal</button>
        </div>
      </div>`;

    document.getElementById("afType").value = t.type;
    document.getElementById("afStatus").value = t.status;
    document.getElementById("afMethod").value = t.method;
    document.getElementById("afAmount").value = t.amount;
    document.getElementById("afDate").value = localDateValue(t.date);

    document.getElementById("afSave").onclick = ()=>{
      const item = {
        type: document.getElementById("afType").value,
        status: document.getElementById("afStatus").value,
        method: document.getElementById("afMethod").value.trim() || "Payment Method",
        amount: Number(document.getElementById("afAmount").value) || 0,
        date: document.getElementById("afDate").value
      };
      if (editIndex < 0) transactions.unshift(item);
      else transactions[editIndex] = item;
      saveTransactions(transactions);
      editor.innerHTML = "";
      editIndex = null;
      adminRender();
      render();
    };

    document.getElementById("afCancel").onclick = ()=>{
      editor.innerHTML = "";
      editIndex = null;
    };
  }

  adminItems.onclick = e=>{
    const edit = e.target.closest("[data-edit]");
    const del = e.target.closest("[data-delete]");
    if (edit) openEditor(Number(edit.dataset.edit));
    if (del){
      const i = Number(del.dataset.delete);
      if(confirm("Hapus transaksi dummy ini?")){
        transactions.splice(i,1);
        saveTransactions(transactions);
        adminRender();
        render();
      }
    }
  };

  document.getElementById("adminAdd").onclick = ()=>openEditor(-1);

  document.getElementById("adminReset").onclick = ()=>{
    if(confirm("Reset ke data dummy awal?")){
      transactions = defaultTransactions.map(x=>({...x}));
      saveTransactions(transactions);
      editor.innerHTML = "";
      adminRender();
      render();
    }
  };

  document.getElementById("adminClear").onclick = ()=>{
    if(confirm("Hapus semua transaksi dummy?")){
      transactions = [];
      saveTransactions(transactions);
      editor.innerHTML = "";
      adminRender();
      render();
    }
  };

  document.getElementById("adminClose").onclick = ()=>{
    history.replaceState({}, "", location.pathname);
    overlay.classList.remove("show");
  };

  adminRender();
})();
