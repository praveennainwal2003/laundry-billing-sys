emailjs.init("YOUR_PUBLIC_KEY");

let total = 0;

function scrollToBooking(){
  document.getElementById("booking").scrollIntoView({behavior:"smooth"});
}

function addItem(name, price){
  const cart = document.getElementById("cart");
  cart.innerHTML += `<tr><td>${name}</td><td>₹${price}</td></tr>`;
  total += price;
  document.getElementById("total").innerText = total;
}

function bookNow(){
  emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{
    name:name.value,
    email:email.value,
    phone:phone.value,
    total:total
  });

  document.getElementById("msg").innerText =
   "Thank you For Booking the Service We will get back to you soon!";
}
