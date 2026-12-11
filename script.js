<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>Store</title>
  <link rel="stylesheet" href="style.css" />
</head>

<body>
  <h1 class="font" id="welcome1">Welcome to our store!</h1>
  <h2 class="font" id="welcome2">Browse our product catalogue below.</h2>

  <div class="font" id="header">
    <small>Skip to section:</small>
    <a href="#CC">Coders Central</a>
    <a href="#foodies">Foodies</a>
    <a href="#MM">Money Museum</a>
    <a href="#counterspell">Counterspell</a>
    <a href="#flag">Flagworld</a>
    <a href="#partner">Partnerships</a>
    <a href="#wally">Wally</a>
    <a href="#miscellaneous">Miscellaneous</a>
  </div>

  <!-- When you add a new product don't forget to update script.js -->
  <!-- Also make sure you got the numbers correct -->
  <!-- Start a new deck every four product cards to create a line break -->

  <h2 class="heads" id="CC">Coders Central</h2>
  <div class="deck"> <!-- Multiple cards are in a "deck" -->
    <div class="productcard">
      <img src = "OS.png" alt = "Vibe Coding OS (1 year licence)" width="320px" height="200px">
      <p class="productname" id="name0"></p>
      <p class="productprice" id="price0"></p>
      <button class="buttondesign" onclick="show(0)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Big Red Button.png" alt = "Big Red Button" width="320px" height="200px">
      <p class="productname" id="name1"></p>
      <p class="productprice" id="price1"></p>
      <button class="buttondesign" onclick="show(1)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "English-Claudish Translator OS (1 year licence)" width="320px" height="200px">
      <p class="productname" id="name10"></p>
      <p class="productprice" id="price10"></p>
      <button class="buttondesign" onclick="show(10)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Computer Monitor.png" alt = "Computer Monitor" width="320px" height="200px">
      <p class="productname" id="name20"></p>
      <p class="productprice" id="price20"></p>
      <button class="buttondesign" onclick="show(20)">Buy Item</button>
    </div>
  </div>

  <div class="deck">
    <div class="productcard">
      <img src = "ABCs.png" alt = "ABCs" width="320px" height="200px">
      <p class="productname" id="name43"></p>
      <p class="productprice" id="price43"></p>
      <button class="buttondesign" onclick="show(43)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Social contract.png" alt = "Social Contract" width="320px" height="200px">
      <p class="productname" id="name25"></p>
      <p class="productprice" id="price25"></p>
      <button class="buttondesign" onclick="show(25)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Digital Citizenship.png" alt = "Digital Citizenship" width="320px" height="200px">
      <p class="productname" id="name26"></p>
      <p class="productprice" id="price26"></p>
      <button class="buttondesign" onclick="show(26)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Doppelganger.png" alt = "Gemini's Sibling" width="320px" height="200px">
      <p class="productname" id="name41"></p>
      <p class="productprice" id="price41"></p>
      <button class="buttondesign" onclick="show(41)">Buy Item</button>
    </div>
  </div>

  <div class="deck">
    <div class="productcard">
      <img src = "API.png" alt = "Someone else's API key" width="320px" height="200px">
      <p class="productname" id="name42"></p>
      <p class="productprice" id="price42"></p>
      <button class="buttondesign" onclick="show(42)">Buy Item</button>
    </div>
  </div>
    
  <h2 class="heads" id="foodies">Foodies</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "Radon.png" alt = "Radon Medicine Bottle" width="320px" height="200px">
      <p class="productname" id="name2"></p>
      <p class="productprice" id="price2"></p>
      <button class="buttondesign" onclick="show(2)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Hot Cross Bun.png" alt = "Hot Cross Bun" width="320px" height="200px">
      <p class="productname" id="name3"></p>
      <p class="productprice" id="price3"></p>
      <button class="buttondesign" onclick="show(3)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Hamburger.png" alt = "Hamburger" width="320px" height="200px">
      <p class="productname" id="name4"></p>
      <p class="productprice" id="price4"></p>
      <button class="buttondesign" onclick="show(4)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "100plus.png" alt = "100plus (24 cans)" width="320px" height="200px">
      <p class="productname" id="name17"></p>
      <p class="productprice" id="price17"></p>
      <button class="buttondesign" onclick="show(17)">Buy Item</button>
    </div>
  </div>

  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "Sonion Rings" width="320px" height="200px">
      <p class="productname" id="name31"></p>
      <p class="productprice" id="price31"></p>
      <button class="buttondesign" onclick="show(31)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Brotato Chips" width="320px" height="200px">
      <p class="productname" id="name32"></p>
      <p class="productprice" id="price32"></p>
      <button class="buttondesign" onclick="show(32)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Lockin.png" alt = "Lock In Coffee" width="320px" height="200px">
      <p class="productname" id="name39"></p>
      <p class="productprice" id="price39"></p>
      <button class="buttondesign" onclick="show(39)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Mexue.png" alt = "Me 学" width="320px" height="200px">
      <p class="productname" id="name40"></p>
      <p class="productprice" id="price40"></p>
      <button class="buttondesign" onclick="show(40)">Buy Item</button>
    </div>
  </div>

  <h2 class="heads" id="MM">Money Museum</h2>
  <!-- 
  REMINDER: Come up with a way to deal with this part 
  Maybe I should add slider instead of +/- buttons? But that would need a big overhaul
  For now I'll focus on displaying the buttons
  -->
  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "An Hour of Time" width="320px" height="200px">
      <p class="productname" id="name5"></p>
      <p class="productinfobutbigger" id="info5"></p>
      <p class="productprice" id="price5"></p>
      <input id="hoursCount" type="number" min="0" max="1000000000" value="1" step="1"
      onkeydown="return ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'Tab'].includes(event.key) || /[0-9]/.test(event.key);">  
      <div class="paymentbuttons">
        <button class="buttondesign" onclick="buyHours()">Confirm Quantity</button>
        <button class="buttondesign" onclick="removeProduct(5)">Remove product</button>
      </div>    
    </div>

    <div class="productcard">
      <img src = "Grant.png" alt = "CS Research Grant (10 USD)" width="320px" height="200px">
      <p class="productname" id="name6"></p>
      <p class="productinfobutbigger" id="info6"></p>
      <p class="productprice" id="price6"></p>
      <input id="grantCount" type="number" min="0" max="1000000000" value="1" step="1"
      onkeydown="return ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'Tab'].includes(event.key) || /[0-9]/.test(event.key);">  
      <div class="paymentbuttons">
        <button class="buttondesign" onclick="buyGrant()">Confirm Quantity</button>
        <button class="buttondesign" onclick="removeProduct(6)">Remove product</button>
      </div>    
    </div>

    <div class="productcard">
      <img src = "Altcoin.png" alt = "Random Altcoin" width="320px" height="200px">
      <p class="productname" id="name7"></p>
      <p class="productinfobutbigger" id="info7"></p>
      <p class="productprice" id="price7"></p> <!-- This one was modified from stripe.html -->
      <input id="altcoinCount" type="number" min="0" max="1000000000" value="1" step="1"
      onkeydown="return ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'Tab'].includes(event.key) || /[0-9]/.test(event.key);">  
      <div class="paymentbuttons">
        <button class="buttondesign" onclick="buyAltcoin()">Confirm Quantity</button>
        <button class="buttondesign" onclick="removeProduct(7)">Remove product</button>
      </div>    
    </div>

    <div class="productcard">
      <img src = "Altcoin.png" alt = "Random Altcoin (Short Option)" width="320px" height="200px">
      <p class="productname" id="name11"></p>
      <p class="productinfobutbigger" id="info11"></p>
      <p class="productprice" id="price11"></p>
      <input id="shortCount" type="number" min="0" max="1000000000" value="1" step="1"
      onkeydown="return ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'Tab'].includes(event.key) || /[0-9]/.test(event.key);">  
      <div class="paymentbuttons">
        <button class="buttondesign" onclick="buyShort()">Confirm Quantity</button>
        <button class="buttondesign" onclick="removeProduct(11)">Remove product</button>
      </div>    
    </div>
  </div>
  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "Vacation (1 Day)" width="320px" height="200px">
      <p class="productname" id="name12"></p>
      <p class="productinfobutbigger" id="info12"></p>
      <p class="productprice" id="price12"></p>
      <input id="vacationCount" type="number" min="0" max="1000000000" value="1" step="1"
      onkeydown="return ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'Tab'].includes(event.key) || /[0-9]/.test(event.key);"> 
      <div class="paymentbuttons">
        <button class="buttondesign" onclick="buyVacation()">Confirm Quantity</button>
        <button class="buttondesign" onclick="removeProduct(12)">Remove product</button>
      </div>
    </div>
    
    <div class="deck">
    <div class="productcard">
      <img src = "Real e-state.png" alt = "Real e-state" width="320px" height="200px">
      <p class="productname" id="name16"></p>
      <p class="productprice" id="price16"></p>
      <button class="buttondesign" onclick="show(16)">Buy Item</button>
    </div>
  </div>
  </div>

  <script>
    const hoursspinbox = document.getElementById("hoursCount");

    function buyHours() {
      const currentHours = Number(
        document.getElementById("hoursCount").value
      );
      if(currentHours == 0) {
        alert("If you want to buy zero, why click on it lol.");
      } else if((currentHours + inventory[5].count) > 24) {
        alert("... we just explained why we can't offer you more than 24 hours a day even if we wanted to...")
      } else if(currentHours == 1) {
        alert("Added 1 Hour to cart!");
        inventory[5].count++;
      } else {
        alert("Added " + currentHours + " Hours to cart!");
        inventory[5].count += currentHours;
      }
    }

    const grantSpinbox = document.getElementById("grantCount");

    function buyGrant() {
      const currentGrant = Number(
        document.getElementById("grantCount").value
      );
      if(currentGrant == 0) {
        alert("If you want to buy zero, why click on it lol.");
      } else if(currentGrant == 1) {
        alert("Added a 10 USD CS Research Grant to cart!");
        inventory[6].count++;
      } else {
        alert("Added " + currentGrant + " stackable 10 USD CS Research Grants to cart!");
        inventory[6].count += currentGrant;
      }
    }

    const shortspinbox = document.getElementById("shortCount");

    function buyShort() {
      const currentShort = Number(
        document.getElementById("shortCount").value
      );
      if(currentShort == 0) {
        alert("If you want to buy zero, why click on it lol.");
      } else if(currentShort == 1) {
        alert("Added 1 altcoin short contract to cart!");
        inventory[11].count++;
      } else {
        alert("Added " + currentShort + " altcoin short contract to cart!");
        inventory[11].count += currentShort;
      }
    }

    const altcoinspinbox = document.getElementById("altcoinCount");

    function buyAltcoin() {
      const currentAltcoin = Number(
        document.getElementById("altcoinCount").value
      );
      if(currentAltcoin == 0) {
        alert("If you want to buy zero, why click on it lol.");
      } else if(currentAltcoin == 1) {
        alert("Added 1 altcoin to cart!");
        inventory[7].count++;
      } else {
        alert("Added " + currentAltcoin + " altcoins to cart!");
        inventory[7].count += currentAltcoin;
      }
    }

    function buyVacation() {
      const currentVacation = Number(
        document.getElementById("vacationCount").value
      );
      if(currentVacation == 0) {
        alert("If you want to buy zero, why click on it lol.");
      } else if(currentVacation == 1) {
        alert("Added 1 day of vacation to cart! Your destination will be revealed on checkout.");
        inventory[12].count++;
      } else {
        alert("Added " + currentVacation + " days of vacation to cart! Your destination will be revealed on checkout.");
        inventory[12].count += currentVacation;
      }
    }
  </script>

  <h2 class="heads" id="counterspell">Counterspell</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "Microslop.png" alt = "Microslop" width="320px" height="200px">
      <p class="productname" id="name14"></p>
      <p class="productprice" id="price14"></p>
      <button class="buttondesign" onclick="show(14)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Megaslop.png" alt = "Megaslop" width="320px" height="200px">
      <p class="productname" id="name15"></p>
      <p class="productprice" id="price15"></p>
      <button class="buttondesign" onclick="show(15)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Ultraslop" width="320px" height="200px">
      <p class="productname" id="name38"></p>
      <p class="productprice" id="price38"></p>
      <button class="buttondesign" onclick="show(38)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "oldpaper.png" alt = "Oldpaper" width="320px" height="200px">
      <p class="productname" id="name18"></p>
      <p class="productprice" id="price18"></p>
      <button class="buttondesign" onclick="show(18)">Buy Item</button>
    </div>
  </div>

  <div class="deck">
    <div class="productcard">
      <img src = "Google Subtracts.png" alt = "Google Subtracts" width="320px" height="200px">
      <p class="productname" id="name19"></p>
      <p class="productprice" id="price19"></p>
      <button class="buttondesign" onclick="show(19)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Blessing.png" alt = "Blessing" width="320px" height="200px">
      <p class="productname" id="name27"></p>
      <p class="productprice" id="price27"></p>
      <button class="buttondesign" onclick="show(27)">Buy Item</button>
    </div>
  </div>

  <h2 class="heads" id="flag">Flagworld</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "Red flag.png" alt = "Red Flag" width="320px" height="200px">
      <p class="productname" id="name21"></p>
      <p class="productprice" id="price21"></p>
      <button class="buttondesign" onclick="show(21)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "White flag.png" alt = "White Flag" width="320px" height="200px">
      <p class="productname" id="name22"></p>
      <p class="productprice" id="price22"></p>
      <button class="buttondesign" onclick="show(22)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Hoover flag.png" alt = "Hoover Flag" width="320px" height="200px">
      <p class="productname" id="name23"></p>
      <p class="productprice" id="price23"></p>
      <button class="buttondesign" onclick="show(23)">Buy Item</button>
    </div>
  </div>

  <h2 class="heads" id="partner">Partnerships</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "Partner (Business Relations)" width="320px" height="200px">
      <p class="productname" id="name28"></p>
      <p class="productprice" id="price28"></p>
      <button class="buttondesign" onclick="show(28)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Partner (Foreign Relations)" width="320px" height="200px">
      <p class="productname" id="name29"></p>
      <p class="productprice" id="price29"></p>
      <button class="buttondesign" onclick="show(29)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Partner (Intimate Relations)" width="320px" height="200px">
      <p class="productname" id="name30"></p>
      <p class="productprice" id="price30"></p>
      <button class="buttondesign" onclick="show(30)">Buy Item</button>
    </div>
  </div>

  <h2 class="heads" id="wally">Wally</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "Berlin Wall" width="320px" height="200px">
      <p class="productname" id="name33"></p>
      <p class="productprice" id="price33"></p>
      <button class="buttondesign" onclick="show(33)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Great Wall" width="320px" height="200px">
      <p class="productname" id="name34"></p>
      <p class="productprice" id="price34"></p>
      <button class="buttondesign" onclick="show(34)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Great Green Wall" width="320px" height="200px">
      <p class="productname" id="name35"></p>
      <p class="productprice" id="price35"></p>
      <button class="buttondesign" onclick="show(35)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "No Image.png" alt = "Great Fire Wall" width="320px" height="200px">
      <p class="productname" id="name36"></p>
      <p class="productprice" id="price36"></p>
      <button class="buttondesign" onclick="show(36)">Buy Item</button>
    </div>
  </div>

  <div class="deck">
    <div class="productcard">
      <img src = "No Image.png" alt = "Wall Mart" width="320px" height="200px">
      <p class="productname" id="name37"></p>
      <p class="productprice" id="price37"></p>
      <button class="buttondesign" onclick="show(37)">Buy Item</button>
    </div>
  </div>

  <h2 class="heads" id="miscellaneous">Miscellaneous</h2>
  <div class="deck">
    <div class="productcard">
      <img src = "COE.png" alt = "Certificate of Entitlement" width="320px" height="200px">
      <p class="productname" id="name8"></p>
      <p class="productprice" id="price8"></p>
      <button class="buttondesign" onclick="show(8)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Kudos.png" alt = "1000 Kudos" width="320px" height="200px">
      <p class="productname" id="name9"></p>
      <p class="productprice" id="price9"></p>
      <button class="buttondesign" onclick="show(9)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Joke.png" alt = "Joke" width="320px" height="200px">
      <p class="productname" id="name13"></p>
      <p class="productprice" id="price13"></p>
      <button class="buttondesign" onclick="show(13)">Buy Item</button>
    </div>

    <div class="productcard">
      <img src = "Time Machine.png" alt = "Time Machine" width="320px" height="200px">
      <p class="productname" id="name24"></p>
      <p class="productprice" id="price24"></p>
      <button class="buttondesign" onclick="show(24)">Buy Item</button>
    </div>
  </div>

  <button class="buttondesign" onclick="checkout()">Continue to Checkout</button>
  <script src="script.js"></script>
  <script>renderProducts();</script>

  <!-- 
    I initially pseudocoded this (https://github.com/Yoon-Ha-Hwang/shop-interface/commit/6102c3e38b61d4c5534eb716b3a4d4e09f0d9352)
    but even I got confused over what I wrote
    so eventually I just asked the AI for help
    (They still aren't entirely AI, I still made changes and checked)
  -->

  <div class="backdrop" id="popup" hidden>
  <div class="display">
    <!-- Close button -->
    <button class="close" id="close" onclick="closePopup()">X</button>
    <h2 class="font" id="namedisplay"></h2>
    <br> <!-- This is just to make space between everything (a.k.a. aesthetic choice) -->
    <div class="splitview">
      <div class="container">
        <img id="imagedisplay" src="" alt="" width="416px" height="260px"> <!-- 30% bigger -->
      </div>
      <div class="container">
        <p class="font" id="descriptiondisplay"></p>
        <p class="font" id="pricedisplay"></p>
        <div class="changebuttons">
          <button class="productcounter" id="increasebutton">+</button>
          <h3 class="font" id="counter"></h3>
          <button class="productcounter" id="decreasebutton">-</button>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
  const popup = document.querySelector("#popup");
  popup.hidden = true;

  function openPopup(x) {
    const productname = inventory[x].getName();
    const productdescription = inventory[x].getInfo();
    const productprice = inventory[x].getPrice();

    document.querySelector("#namedisplay").innerHTML = productname;
    document.querySelector("#descriptiondisplay").innerHTML = productdescription;
    
    const imgElement = document.querySelector("#imagedisplay");
    imgElement.src = inventory[x].getImage();
    imgElement.alt = productname;

    document.querySelector("#pricedisplay").innerHTML = `<img src="Custom Currency Icon.png" alt="$" width="15px" height="25px"> ${productprice}`;

    /* I was about to put them into the <button> tag but I realised that it wouldn't work since x isn't local */
    document.querySelector("#increasebutton").onclick = () => buyProduct(x);
    document.querySelector("#decreasebutton").onclick = () => removeProduct(x);

    updateQuantity(x);
  }

  function show(x) {
    popup.hidden = false;
    openPopup(x);
  }

  function closePopup() {
    popup.hidden = true;
  }

  /* End of AI-enhanced code block */

  /* This part inspired by stripe2.html */
  const counter = document.getElementById("counter");

  function updateQuantity(x) {
    counter.innerHTML = inventory[x].getCount();
  }
  /* End of inspired code block */
</script>
  

  <footer>
    <br><br>
    <img src = "Company Logo.png" alt="Can Tho Enterprises Pte. Ltd." width="150px" height="90px"> 
    <br>Disclaimer: The entire website is for demonstration purposes only. Information presented might not be factually true, and are intended for entertainment. Developer is not liable for any losses arising due to the trust of information presented on this demonstration. 
  </footer>
</body>
