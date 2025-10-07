let array = [{
    "Id": 35,
    "Nome": "Academia",
    "Feito": false
},
    {"Id": 38,
    "Nome": "Futebol",
    "Feito": false
}    ];

console.log(array)

let id = 38
let nome = "comer pizza"
let feito = true

array.push({"Id": 99, "Nome": "acordar", "Feito": false })

console.log(array)

const filtrada = array.filter(r => r.Id !== 99)

console.log(filtrada)