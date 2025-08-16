function myFunction() {
      let selectBox = document.getElementById("mySelect");
      let inputBox = document.getElementById("inputBox");

      if (selectBox.value === "2") {
        inputBox.style.display = "block";
      } else {
        inputBox.style.display = "none";
      }
    }
function HienThiThongTin1() {
    var input1 = document.getElementById('khuvuc');
    var input2 = document.getElementById('doituong');
    var input3 = document.getElementById('diemchuan');
    // 3 con điểm
    var input4 = document.getElementById('diemso1');
    var input5 = document.getElementById('diemso2');
    var input6 = document.getElementById('diemso3');
    // xet data
    let output1= String(input1.value);
    let output2= Number(input2.value);
    let output3= Number(input3.value);
    let a= Number(input4.value);
    let b= Number(input5.value);
    let c= Number(input6.value);
    if ( a === 0 || b === 0 || c === 0)
        {
            let rot="  Bạn đã rớt do có môn 0đ"
            var tagSpanKetQua=document.getElementById('khuvucchon');
            tagSpanKetQua.innerHTML=rot;
        }
    else 
        {
            let d=a+b+c;
            // xét khu vực
            switch (output1) {
                case "A": {
                    var age1 = 2;
                    break;
                }  
                case "B": {
                    var age1 = 1;
                    break;
                }
                case "C": {
                    var age1 = 0.5;
                    break;
                }  
                default: {
                    var age1 = 0;
                }
            }
            // xét đối tượng
            switch (output2) {
                case 1: {
                    var age2 = 2.5;
                    break;
                }  
                case 2: {
                    var age2 = 1.5;
                    break;
                }
                case 3: {
                    var age2 = 1;
                    break;
                }  
                default: {
                    var age2 = 0;
                }
            }
            d=d+age1+age2;
            if (output3>d) 
            {
                let age3= "  Bạn đã rớt với số điểm " + String(d);
                var tagSpanKetQua=document.getElementById('khuvucchon');
                tagSpanKetQua.innerHTML=age3;
            }
            else 
            {
                let age3= "  Bạn đã đậu với số điểm " + String(d);
                var tagSpanKetQua=document.getElementById('khuvucchon');
                tagSpanKetQua.innerHTML=age3;
            }
            
        }
    
}
function HienThiThongTin2() {
    var input7=document.getElementById('hovaten');
    var input8=document.getElementById('sokw');
    let add1= String(input7.value);
    let add2= Number(input8.value);
    if (add2 === 0 || String(add2) === "") {
        c
        let tiendien= "Họ tên: "+add1 +"; Tiền điện là: 0";
        var tagSpanKetQua=document.getElementById('khutiendien');
        tagSpanKetQua.innerHTML=tiendien;
    }
    else {
        if (add2 <=50) {
            let tongtiendien=add2 * 500;
            let format=tongtiendien.toLocaleString('en-US');
            let tiendien= "Họ tên: " + add1 + "; Tiền điện là: " + format;
            var tagSpanKetQua=document.getElementById('khutiendien');
            tagSpanKetQua.innerHTML=tiendien;
        }
        if (50<add2 && add2<=100) {
            let cucno=add2-50;
            let tongtiendien=cucno*650 + 50*500;
            let format=tongtiendien.toLocaleString('en-US');
            let tiendien= "Họ tên: " +add1 + "; Tiền điện là: " + format;
            var tagSpanKetQua=document.getElementById('khutiendien');
            tagSpanKetQua.innerHTML=tiendien;
        }
        if (100<add2 && add2<=200) {
            let cucno=add2-100;
            let tongtiendien=cucno*850 + 50*(500+650);
            let format=tongtiendien.toLocaleString('en-US');
            let tiendien= "Họ tên: " +add1 + "; Tiền điện là: " + format;
            var tagSpanKetQua=document.getElementById('khutiendien');
            tagSpanKetQua.innerHTML=tiendien;
        }
        if (200<add2 && add2<=350) {
            let cucno=add2-200;
            let tongtiendien=cucno*1100+50*(500+650)+100*850;
            let format=tongtiendien.toLocaleString('en-US');
            let tiendien= "Họ tên: " +add1 + "; Tiền điện là: " + format;
            var tagSpanKetQua=document.getElementById('khutiendien');
            tagSpanKetQua.innerHTML=tiendien;
        }
        if (add2>350) {
            let cucno=add2-350;
            let tongtiendien=cucno*1300+50*(500+650)+100*850+150*1100;
            let format=tongtiendien.toLocaleString('en-US');
            let tiendien= "Họ tên: " +add1 + "; Tiền điện là: " + format;
            var tagSpanKetQua=document.getElementById('khutiendien');
            tagSpanKetQua.innerHTML=tiendien;
        }
    }
}
function HienThiThongTin3() {
// run xét
let selectBox = document.getElementById("mySelect");
    if (selectBox.value === "1") {
    var inpart1=document.getElementById('masokhach');
    var inpart2=document.getElementById('sokenhcao');
    let outpart1= String(inpart1.value);
    let outpart2= Number(inpart2.value);
    let tiencap=4.5+20.5+outpart2*7.5;
    let format = tiencap.toLocaleString('en-US', { style: 'currency', currency: 'USD'});
    let sumry="Mã số khách hàng: "+ outpart1 +";Tiền cáp: "+ format;
    var tagSpanKetQua=document.getElementById('thutiencap');
    tagSpanKetQua.innerHTML=sumry;
    }
    if (selectBox.value === "2") {
    var inpart1=document.getElementById('masokhach');
    var inpart2=document.getElementById('sokenhcao');
    var inpart3=document.getElementById('ahihi');
    let outpart1= String(inpart1.value);
    let outpart2= Number(inpart2.value);
    let outpart3= Number(inpart3.value);
    let tiencap=0;
        if (outpart3 <=10) {
        tiencap=15+75+outpart2*50;
        } else {
        let ab=outpart3-10;
        let hah=ab*5+75;
        tiencap=15+hah+outpart2*50;
        }
    let format = tiencap.toLocaleString('en-US', { style: 'currency', currency: 'USD'});
    let sumry="Mã số khách hàng: "+ outpart1 +";Tiền cáp: "+ format;
    var tagSpanKetQua=document.getElementById('thutiencap');
    tagSpanKetQua.innerHTML=sumry;
    }


}
function HienThiThongTin4() {
    var insut1=document.getElementById('yourname');
    var insut2=document.getElementById('tienthuenam');
    var insut3=document.getElementById('nguoiphuthuoc');
    let outsut1= String(insut1.value);
    let outsut2= Number(insut2.value);
    let outsut3= Number(insut3.value);
    let tongthue=0;
    tongthue=outsut2-4000000-outsut3*1600000;
    if (tongthue <=0) {
        alert('Số tiền thuế bạn nhập vào không hợp lệ!');
        let sochiu="Họ tên: "+outsut1+"; Tiền thuế là: 0";
        var tagSpanKetQua=document.getElementById('thutienthue');
        tagSpanKetQua.innerHTML=sochiu;
    } else {
        switch (true) {
            case (tongthue<=60000000):
                tongthue=tongthue*0.05;
                break;
            case (60000000<tongthue && tongthue <=120000000):
                tongthue=tongthue*0.1;
                break;
            case (120000000<tongthue && tongthue<=210000000):
                tongthue=tongthue*0.15;
                break;
            case (210000000<tongthue && tongthue<=384000000):
                tongthue=tongthue*0.2;
                break;
            case (384000000<tongthue && tongthue<=624000000):
                tongthue=tongthue*0.25;
                break;
            case (624000000<tongthue && tongthue<=960000000):
                tongthue=tongthue*0.3;
                break;
            case (tongthue>960000000):
                tongthue=tongthue*0.35;
                break;
        }
        let format =tongthue.toLocaleString('en-US') + " VND";
        let sochiu="Họ tên: "+outsut1+"; Tiền thuế là: "+format;
        var tagSpanKetQua=document.getElementById('thutienthue');
        tagSpanKetQua.innerHTML=sochiu;
    }
}