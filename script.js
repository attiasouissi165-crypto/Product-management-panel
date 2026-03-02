let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')

// get total
function getTotal()
{
    if(price.value != ''){
let result = (+price.value + +taxes.value + +ads.value) 
- +discount.value;
total.innerHTML = result;
total.style.background = '#040'
    }else{
        total.innerHTML = '';
        total.style.background = 'red'
    }
}
// create product
// save localstorage
let dataPro;
if(localStorage.product != null){
    datapro = JSON.parse(localStorage.product)
}else{
let dataPro = [];}

submit.onclick = function(){
    let newPro = {
title:title.value,
price:price.value,
taxes:taxes.value,
ads:ads.value,
discount:discount.value,
total:total.innerHTML,
count:count.value,
category:category.value,
    }
    dataPro.push(newPro);
    localStorage.setItem('product',        JSON.stringify(dataPro)     )
        clearData()
        showData()
    
    

}

//clear inputs
function clearData(){
title.value = '';
price.value = '';
taxes.value = '';
ads.value = '';
discount.value = '';
total.innerHTML = '';
count.value = '';
category.value = '';
}

//read
function showData(){
    let table = '';
    for(let i = 0; i < dataPro.length;i++){
        table += `
        <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}/td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].count}</td>
            <td>${datapro[i].category}</td>
            <td><button id="update">update</button></td>
            <td><button id="delete">delete</button></td>
        </tr> 
        `

    }
    console.log(table) 
    document.getElementById('tbody').innerHTML = table;
}

// count
// delete
//update
//search
//clea




























