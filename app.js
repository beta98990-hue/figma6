let baho = [45, 80, 100, 55, 70, 35]
for (let i = 0; i < baho.length; i++) {
    if (baho[i] >= 60) {
        console.log("O'quvchi " + (i + 1) + "-baho: " + baho[i] + " - O'tdi");
    }else {
        console.log("O'quvchi " + (i + 1) + "-baho: " + baho[i] + " - O'tmadi");
    }
}



let meva = ["olma", "anor", "behi", "shaftoli", "gilos", "o'rik"]
for (let  i = 0; i < meva.length; i++) {
 console.log(meva[i] + " uzunligi: " + meva[i].length)
}



let ismlar = ["Ali", "Vali", "Sami", "G'ani"];
let qidirilayotganIsm = "Ali";

for (let i = 0; i < ismlar.length; i++) {
    console.log("Tekshirilmoqda: " + ismlar[i]);
    
    if (ismlar[i] === qidirilayotganIsm) {
        console.log("Topildi! Ism tartibi: " + (i + 1));
        break; 
    }
}



let arr = [12, 45, 2, 89, 34, 6];

let max = arr[0]; 

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}   
console.log("Eng katta son:", max);




let s = ["olma", "anor", "behi", "shaftoli", "gilos", "o'rik"];
console.log(s.map(meva => meva.toLocaleUpperCase()));




let ism = "nUriddin";
console.log(ism.toLocaleLowerCase());
console.log(ism.slice( 0, 1).toLocaleUpperCase() + ism.slice(1).toLocaleLowerCase());



let poyezd = ["Kupe" , "Platskart" , "Vagon" , "Luxe"];
poyezd.push("3-vagon")
poyezd.shift()
poyezd.unshift("1-vagon")
console.log(poyezd);



let gap = "Men JavaScript dasturlash tilini o'rganmoqdaman";
gap.includes("JavaScript") ?
 console.log("Gapda 'JavaScript' so'zi mavjud") : 
 console.log("Gapda 'JavaScript' so'zi mavjud emas");




 let front = "Frontend zo'r soha";
 front.slice(0, 8)
    console.log(front.slice(0, 8));




let olma = "olma pish ogzimga tush";
olma.replace("olma", "behi")
console.log(olma.replace("olma", "behi"));



let raqamlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let juftRaqamlar = raqamlar.filter(raqam => raqam % 2 === 0);
let toqRaqamlar = raqamlar.filter(raqam => raqam % 2 !== 0);
console.log(toqRaqamlar);
console.log(juftRaqamlar);


let numbers = 0;
for (let i = 1; i <= 100; i++) {
     ( numbers = numbers + i) 
}
console.log(numbers);




let parol = ""; 

while (parol !== "12345") {
  parol = prompt("Parol nima?");
}

alert("To'g'ri parol kiritildi!");



let karajadval = 0 
for (let i=1 ; i * 5 <= 50 ; i++) {
    karajadval = i*5
    console.log(karajadval);
}



let tesakarisanash = 10;
for (let i = tesakarisanash; i >= 1; i--) {
    console.log(i);
}
