const customerId =
Number(localStorage.getItem("selectedCustomer"));

let customers =
JSON.parse(localStorage.getItem("customers") || "[]");

let customer =
customers.find(c => c.id === customerId);

if(customer){
customer.orders = customer.orders || [];
}

function updateWallet(){

document.getElementById("wallet").innerText =
Number(customer.wallet || 0).toLocaleString() + " ریال";

}

function saveOrder(){

console.log("SAVE ORDER WORKS");

if(!customer){
alert("مشتری پیدا نشد");
return;
}

customer.orders = customer.orders || [];

const serviceSelect =
document.getElementById("service");

const serviceName =
serviceSelect.options[serviceSelect.selectedIndex].text;

const price = Number(serviceSelect.value);

const deposit =
Number(document.getElementById("deposit").value || 0);

const delivery =
document.getElementById("delivery").value;

const photoInput =
document.getElementById("photo");

const file = photoInput.files[0];

function createOrder(photoData){

const order = {
id: Date.now(),
service: serviceName,
price: price,
deposit: deposit,
remain: price - deposit,
delivery: delivery,
photo: photoData || "",
status: "درحال انجام",
date: new Date().toLocaleDateString("fa-IR")
};

customer.orders.push(order);

customer.wallet =
Number(customer.wallet || 0) + deposit;

saveCustomers();
renderOrders();
updateWallet();

alert("سفارش ثبت شد");
}

if(file){

const reader = new FileReader();

reader.onload = function(e){
createOrder(e.target.result);
};

reader.readAsDataURL(file);

}else{

createOrder("");

}

}

function saveCustomers(){

const index =
customers.findIndex(c => c.id === customer.id);

customers[index] = customer;

localStorage.setItem(
"customers",
JSON.stringify(customers)
);

}

function markDone(orderId){

const order =
customer.orders.find(o => o.id === orderId);

if(!order) return;

order.status = "تحویل شده";

saveCustomers();
renderOrders();

}

function cancelOrder(orderId){

const order =
customer.orders.find(o => o.id === orderId);

if(!order) return;

order.status = "لغو شده";

saveCustomers();
renderOrders();

}

function deleteOrder(orderId){

if(!confirm("حذف شود؟")) return;

customer.orders =
customer.orders.filter(o => o.id !== orderId);

saveCustomers();
renderOrders();

}

function addPayment(orderId){

const order =
customer.orders.find(o => o.id === orderId);

if(!order) return;

const amount =
Number(prompt("مبلغ پرداختی"));

if(!amount || amount <= 0) return;

order.remain = Math.max(0, order.remain - amount);

customer.wallet =
Number(customer.wallet || 0) + amount;

saveCustomers();
updateWallet();
renderOrders();

}

function editOrder(orderId){

const order =
customer.orders.find(o => o.id === orderId);

if(!order) return;

const newPrice =
prompt("قیمت جدید", order.price);

if(newPrice){

order.price = Number(newPrice);
order.remain = order.price - order.deposit;

}

saveCustomers();
renderOrders();

}

function renderOrders(){

let html = "";

customer.orders.slice().reverse().forEach(order => {

html += `
<div class="order">

<b>${order.service}</b>

<br><br>

💵 قیمت: ${order.price.toLocaleString()} ریال<br>
💰 بیعانه: ${order.deposit.toLocaleString()} ریال<br>
📌 مانده: ${order.remain.toLocaleString()} ریال<br>
📅 تحویل: ${order.delivery}<br>
📋 وضعیت: ${order.status}<br>
🕒 ثبت: ${order.date}<br>

${order.photo ? `<img src="${order.photo}">` : ""}

<button class="blue" onclick="addPayment(${order.id})">ثبت پرداخت</button>
<button class="green" onclick="markDone(${order.id})">تحویل شد</button>
<button class="blue" onclick="editOrder(${order.id})">ویرایش</button>
<button class="red" onclick="cancelOrder(${order.id})">لغو</button>
<button onclick="deleteOrder(${order.id})">حذف</button>

</div>
`;
});

document.getElementById("orders").innerHTML = html;

}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
  .then(() => console.log("PWA Ready"));
}