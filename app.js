
const DEFAULT_ITEMS = [{"category": "Mercearia", "name": "Arroz Assaí 5 kg", "qty": 1, "unit": "un", "expected": 27.99}, {"category": "Mercearia", "name": "Feijão 1 kg", "qty": 2, "unit": "un", "expected": 17.98}, {"category": "Mercearia", "name": "Óleo de soja 900 ml", "qty": 2, "unit": "un", "expected": 13.98}, {"category": "Mercearia", "name": "Maionese", "qty": 1, "unit": "un", "expected": 10.99}, {"category": "Mercearia", "name": "Mostarda", "qty": 1, "unit": "un", "expected": 5.99}, {"category": "Mercearia", "name": "Ketchup", "qty": 1, "unit": "un", "expected": 7.99}, {"category": "Mercearia", "name": "Atum sólido", "qty": 1, "unit": "un", "expected": 9.99}, {"category": "Mercearia", "name": "Miojo", "qty": 1, "unit": "un", "expected": 2.19}, {"category": "Mercearia", "name": "Macarrão", "qty": 1, "unit": "un", "expected": 3.99}, {"category": "Mercearia", "name": "Molho de tomate", "qty": 4, "unit": "un", "expected": 9.96}, {"category": "Misturas", "name": "Carne bovina moída", "qty": 1.5, "unit": "kg", "expected": 49.35}, {"category": "Misturas", "name": "Carne bovina em cubos", "qty": 1.5, "unit": "kg", "expected": 59.85}, {"category": "Misturas", "name": "Bife bovino", "qty": 1.5, "unit": "kg", "expected": 64.35}, {"category": "Misturas", "name": "Filé de peito de frango", "qty": 1.5, "unit": "kg", "expected": 22.49}, {"category": "Misturas", "name": "Frango para estrogonofe", "qty": 1.0, "unit": "kg", "expected": 15.99}, {"category": "Misturas", "name": "Peito de frango inteiro", "qty": 1.5, "unit": "kg", "expected": 19.49}, {"category": "Misturas", "name": "Linguiça toscana", "qty": 1.0, "unit": "kg", "expected": 19.99}, {"category": "Misturas", "name": "Linguiça calabresa", "qty": 0.8, "unit": "kg", "expected": 18.39}, {"category": "Frios e Padaria", "name": "Mortadela", "qty": 1, "unit": "un", "expected": 14.99}, {"category": "Frios e Padaria", "name": "Muçarela", "qty": 1, "unit": "un", "expected": 39.99}, {"category": "Frios e Padaria", "name": "Presunto", "qty": 1, "unit": "un", "expected": 24.99}, {"category": "Frios e Padaria", "name": "Requeijão — pote pequeno", "qty": 2, "unit": "un", "expected": 15.98}, {"category": "Frios e Padaria", "name": "Pão de forma", "qty": 1, "unit": "un", "expected": 7.99}, {"category": "Hortifruti", "name": "Limão", "qty": 1, "unit": "kg", "expected": 7.99}, {"category": "Hortifruti", "name": "Laranja pera para suco", "qty": 3, "unit": "kg", "expected": 11.97}, {"category": "Laticínios", "name": "Leite", "qty": 2, "unit": "un", "expected": 9.98}, {"category": "Higiene", "name": "Papel higiênico folha dupla", "qty": 1, "unit": "pct", "expected": 26.99}, {"category": "Higiene", "name": "Papel toalha", "qty": 1, "unit": "pct", "expected": 8.99}, {"category": "Higiene", "name": "Sabonete", "qty": 1, "unit": "un", "expected": 3.49}, {"category": "Higiene", "name": "Desodorante", "qty": 1, "unit": "un", "expected": 14.99}, {"category": "Higiene", "name": "Shampoo", "qty": 1, "unit": "un", "expected": 18.99}, {"category": "Limpeza", "name": "Sabão em pó Tixan", "qty": 1, "unit": "un", "expected": 21.99}, {"category": "Limpeza", "name": "Detergente", "qty": 1, "unit": "un", "expected": 2.99}, {"category": "Limpeza", "name": "Bombril", "qty": 1, "unit": "un", "expected": 4.99}, {"category": "Limpeza", "name": "Desinfetante", "qty": 1, "unit": "un", "expected": 8.99}];
const KEY = 'listaComprasAssaiV1';
const BUDGET_KEY = 'listaComprasBudgetV1';

let items = JSON.parse(localStorage.getItem(KEY) || 'null') || DEFAULT_ITEMS.map((x,i)=>({...x,id:Date.now()+i,paid:null,bought:false,note:''}));
let budget = Number(localStorage.getItem(BUDGET_KEY) || 600);

const brl = v => (Number(v)||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const save = () => {
  localStorage.setItem(KEY, JSON.stringify(items));
  localStorage.setItem(BUDGET_KEY, String(budget));
};

function totals(){
  const expected = items.reduce((s,i)=>s+(Number(i.expected)||0),0);
  const paid = items.reduce((s,i)=>s+(Number(i.paid)||0),0);
  return {expected,paid,balance:budget-paid};
}

function render(){
  const {expected,paid,balance}=totals();
  document.querySelector('#budget').textContent=brl(budget);
  document.querySelector('#expected').textContent=brl(expected);
  document.querySelector('#paid').textContent=brl(paid);
  document.querySelector('#balance').textContent=brl(balance);
  document.querySelector('#progress').style.width=Math.min(100, budget? paid/budget*100:0)+'%';

  const root=document.querySelector('#list');
  root.innerHTML='';
  const cats=[...new Set(items.map(i=>i.category))];
  cats.forEach(cat=>{
    const sec=document.createElement('section');
    sec.className='category';
    sec.innerHTML=`<h2>${cat}</h2>`;
    items.filter(i=>i.category===cat).forEach(i=>{
      const row=document.createElement('div');
      row.className='item'+(i.bought?' done':'');
      row.innerHTML=`
        <input type="checkbox" ${i.bought?'checked':''} aria-label="Comprado">
        <div>
          <div class="name">${i.name}</div>
          <div class="meta">${i.qty} ${i.unit} · previsto ${brl(i.expected)}</div>
        </div>
        <div class="money"><label>Preço pago</label><input type="number" min="0" step="0.01" value="${i.paid??''}" placeholder="0,00"></div>
        <button class="danger">Excluir</button>
        <div class="note"><input type="text" value="${i.note||''}" placeholder="Observação"></div>`;
      const [check]=row.querySelectorAll('input[type=checkbox]');
      const paidInput=row.querySelector('input[type=number]');
      const noteInput=row.querySelector('input[type=text]');
      check.onchange=e=>{i.bought=e.target.checked;save();render();};
      paidInput.oninput=e=>{i.paid=e.target.value===''?null:Number(e.target.value);save();renderDashboardOnly();};
      noteInput.oninput=e=>{i.note=e.target.value;save();};
      row.querySelector('button').onclick=()=>{items=items.filter(x=>x.id!==i.id);save();render();};
      sec.appendChild(row);
    });
    root.appendChild(sec);
  });
}

function renderDashboardOnly(){
  const {expected,paid,balance}=totals();
  document.querySelector('#expected').textContent=brl(expected);
  document.querySelector('#paid').textContent=brl(paid);
  document.querySelector('#balance').textContent=brl(balance);
  document.querySelector('#progress').style.width=Math.min(100, budget? paid/budget*100:0)+'%';
}

document.querySelector('#budgetBtn').onclick=()=>{
  const v=prompt('Informe o orçamento mensal:',budget);
  if(v!==null && !isNaN(Number(v))){budget=Number(v);save();render();}
};
document.querySelector('#resetBtn').onclick=()=>{
  if(confirm('Limpar preços pagos e marcações de compra?')){
    items=items.map(i=>({...i,paid:null,bought:false,note:''}));save();render();
  }
};
document.querySelector('#restoreBtn').onclick=()=>{
  if(confirm('Restaurar a lista padrão? Itens adicionados serão removidos.')){
    items=DEFAULT_ITEMS.map((x,i)=>({...x,id:Date.now()+i,paid:null,bought:false,note:''}));save();render();
  }
};
document.querySelector('#exportBtn').onclick=()=>{
  const data={budget,items,exportedAt:new Date().toISOString()};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='backup-lista-compras.json';a.click();
  URL.revokeObjectURL(a.href);
};
document.querySelector('#importInput').onchange=async e=>{
  const file=e.target.files[0]; if(!file)return;
  try{
    const data=JSON.parse(await file.text());
    if(!Array.isArray(data.items))throw new Error();
    items=data.items; budget=Number(data.budget)||600;save();render();
  }catch{alert('Arquivo de backup inválido.');}
  e.target.value='';
};
document.querySelector('#addForm').onsubmit=e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  items.push({
    id:Date.now(),name:fd.get('name').trim(),category:fd.get('category').trim()||'Outros',
    qty:Number(fd.get('qty'))||1,unit:fd.get('unit')||'un',expected:Number(fd.get('expected'))||0,
    paid:null,bought:false,note:''
  });
  save();e.target.reset();render();
};

if('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js');
render();
