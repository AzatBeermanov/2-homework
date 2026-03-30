const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { 
        name: "Ноутбук", 
        price: 50000, 
        quantity: 1 
      },
      { 
        name: "Мышь", 
        price: 1500,
        quantity: 2
      }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      {
        name: "Телефон",
        price: 30000, 
        quantity: 1 
      },
      { name: "Чехол", 
        price: 1000, 
        quantity: 3 
      }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { 
         name: "Клавиатура",
         price: 2500, 
         quantity: 1 
        },
      {
        name: "Монитор", 
        price: 12000, 
        quantity: 1 
      }
    ]
  }
];
var maxOrderTotal = 0
var maxCustomer = ""
var maxIncome = 0

for(var i = 0; i < orders.length; i++ ){
    var order = orders[i]
    var orderTotal = 0;
    
    for(var j = 0; j < order.items.length; j++){
        var item = order.items[j]
        orderTotal += item.price * item.quantity
    }
    console.log("сума заказа",order.id, ";", orderTotal);

    maxIncome += orderTotal

    if(orderTotal > maxOrderTotal){
        maxOrderTotal = orderTotal
        maxCustomer = order.customer
    }
    
}
console.log("сума всех заказов",maxIncome);
    
console.log("самый дорогой заказ", maxCustomer);

var productStats = {}

for(var i = 0; i < orders.length; i++){
    var items = orders[i].items;
    for(var j = 0; j < items.length; j++){
        var item = items[j];
    }
    if(productStats[item.name] === undefined){
      productStats [item.name] = 0;
    }
    productStats [item.name] += item.quantity;
}
console.log("товары и количество", productStats);


 var mostPopularName = "";
 var mostPopularQty = 0;
 
  for (var name in productStats) {
   if (productStats[name] > mostPopularQty) {
     mostPopularQty = productStats[name];
     mostPopularName = name;
   }
 }
 
console.log("Самый популярный товар:", mostPopularName, mostPopularQty);




