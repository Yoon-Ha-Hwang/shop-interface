class Products {
    constructor(name, info, price, image) {
        this.name = name;
        this.info = info;
        this.price = price;
        this.count = 0;
        this.image = image;
    }

    buy() {
        this.count++;
        console.log("Added " + this.name + " to cart!");
    }

    remove() {
        if(this.count != 0) {
            console.log("Removed " + this.name + " from the cart.");
            this.count = 0;
        } else {
            console.log("You don't have any " + this.name + " in your cart.");
        }
    }

    getPrice() {
        return this.price;
    }

    getInfo() {
        return this.info;
    }

    getName() {
        return this.name;
    }

    getCount() {
        return this.count;
    }

    getImage() {
        return this.Image;
    }
}

//Reminder, this is name-info-price
const inventory = [ 
    new Products( //0
        "Vibe Coding OS (1 year licence)",
        "This OS will generate code beyond human comprehension.<br><br>Included with purchase (99 years licences):<ul><li>Job Hunt OS</li><li>Burning Tokens like Papiermarks OS</li><li>Windows 11 :( no money to buy MacOS</li><li>Computer Assisted Foreclosure OS</li><li>Electric stove computer expansion CAD set</li></ul>", 
        300000,
        '<img src = "OS.png" alt = "Vibe Coding OS (1 year licence)" width="320px" height="200px"></img>'
    ),
    new Products( //1
        "Big Red Button", 
        "This button will instantly make all Claude users wait 5 hours to use Claude AI again, no matter the subscription level.<br><br>100% functionality guaranteed!<br>How do I know? Because a customer is using an autoclicker on the button right now.", 
        5000,
        '<img src = "Big Red Button.png" alt = "Big Red Button" width="320px" height="200px"></img>'
    ),
    new Products( //2
        "Radon Medicine Bottle", 
        "Volume: 28.3mL (1 ounce)<br>Potency: 1 sievert<br>Energy: a lot of kilojoules<br>Proteins: 0mg<br>Carbohydrates: 0mg<br>Fat: 0mg<br>Functionality: I don't know, you tell me.", 
        40,
        '<img src = "Radon.png" alt = "Radon Medicine Bottle" width="320px" height="200px"></img>'
    ),
    new Products( //3
        "Hot Cross Bun", 
        "Good luck trying to eat it...", 
        3,
        '<img src = "Hot Cross Bun.png" alt = "Hot Cross Bun" width="320px" height="200px"></img>'
    ),
    new Products( //4
        "Hamburger", 
        "Ham not included.",
        17,
        '<img src = "Hamburger.png" alt = "Hamburger" width="320px" height="200px"></img>'
    ),
    new Products( //5
        "An Hour of Time",
        "STACKABLE work hours for sale ($65 per hour)<br><br>Sure, money can't buy time...<br>... but it <strong>DOES</strong> buy someone else's.<br><br>It's so OP that nature forced us to limit sales to 24 hours per day.",
        65,
        '<img src = "No Image.png" alt = "An Hour of Time" width="320px" height="200px"></img>'
    ),
    new Products( //6
        "CS Research Grant (10 USD)",
        "Although why would you spend money to buy a grant, when you can just pay yourself?", 
        12,
        '<img src = "Grant.png" alt = "CS Research Grant (10 USD)" width="320px" height="200px"></img>'
    ),
    new Products( //7
        "Random Altcoin",
        "Trust me bro, forget about the tech people who say it's not even worth $10<sup>-5</sup>, they are just losers. I promise you, they gonna cry when this coin is worth $10<sup>5</sup>!1!1!1<sup>*</sup><br><br><small>* Previous successes do not guarantee future successes. Claims presented have not yet been verified by the FTC.</small>",
        1,
        '<img src = "Altcoin.png" alt = "Random Altcoin" width="320px" height="200px"></img>'
    ),
    new Products( //8
        "Certificate of Entitlement", 
        "You need it to complete the 5Cs<br><br>(ERP and Touch n' Go not included)", 
        120000,
        '<img src = "COE.png" alt = "Certificate of Entitlement" width="320px" height="200px"></img>'
    ),
    new Products( //9
        "1000 Kudos", 
        "You can trade it for 1000 upvotes/likes/thumbs ups/5 stars/etc. on any social media platform.<br><br>Examples (not exhaustive): Google Maps, Reddit, Instagram, Facebook, Twitter, YouTube, LinkedIn, WeChat, Douyin, Xiaohongshu, etc.<br><br><small>We cannot be held liable if they get revoked or your account is suspended.</small>", 
        40,
        '<img src = "Kudos.png" alt = "1000 Kudos" width="320px" height="200px"></img>'
    ),
    new Products( //10
        "English-Claudish Translator OS", 
        "Limited time deal! Buy 1 Get 3: <ul><li>English-English Translator OS [FREE]</li><li>Claudish-Claudish Translator OS [FREE]</li><li>English-Claudish Translator OS is AI-powered, so it's still rate-limited.</li></ul>", 
        70,
        '<img src = "No Image.png" alt = "English-Claudish Translator OS" width="320px" height="200px"></img>'
    ),
    new Products( //11
        "Random Altcoin (Short Option)",
        "Great choice, you gonna make trillions more than the normal version<sup>*</sup>. Forget about what the disclaimer says, they are just hallucinating.<br><br><small>* Previous successes do not guarantee future successes. Claims presented have not yet been verified by the FTC. This investment product involves high risks and the potential to lose more than what was invested.</small>",
        1,
        '<img src = "Altcoin.png" alt = "Random Altcoin (short option)" width="320px" height="200px"></img>'
    ),
    new Products( //12
        "Vacation (1 day, stackable)",
        "The good side is that it's on discount.<br>The down side is that you don't know where it is.<br>But hey, life is a game of luck, no?",
        500,
        '<img src = "No Image.png" alt = "Vacation (1 day, stackable)" width="320px" height="200px"></img>'
    ),
    new Products( //13
        "Joke",
        "It takes longer to generate than to ship, honestly...<br><br>Non-tranferrable. Any reproduction of the joke is strictly prohibited.",
        9,
        '<img src = "Joke.png" alt = "Joke" width="320px" height="200px"></img>'
    ),
    new Products( //14
        "Microslop",
        "This software will change the ACTIVATE WIDOWS watermark to 100% vw and 100% vh. Use it against your arch-enemies (100% anonymous).<br><br> To remove they must prove that they are a widow by uploading her husband's death certificate. To help them out we will also send them this guide: <ol><li>Go to tkinter (that one app where singles swipe dating profiles) and buy a husband</li><li>Read <i>\"A Good Girl's Guide to Murder\"</i></li><li>Get death certificate from gov website</li></ol>It will also ship unskippable <s>Apple Advocacy Ads</s> software updates every 5 minutes until you call off the attack, although why would you? You already crossed the Ruby-con.",
        42,
        '<img src = "Microslop.png" alt = "Microslop" width="320px" height="200px"></img>'
    ),
    new Products( //15
        "Megaslop",
        "Microslop too weak for you?<br>Introducing Megaslop a.k.a. Microslop 2.0.<br><br>Features:<ol><li>If the user opens the Microslop clone of Google Sheets, they will be sentenced to Blue Screen of Death and Death By a Thousand Cuts (I mean in real life, not the song because then it's not a retribution)</li><li>Their computer can only use Comic Sans, mojibake, and Command Line Interface</li><li>Everything in the Microslop clone of iCloud account will be replaced by a single OG <i>Oregon Trail</i> game file, even though it's only runnable on an Apple II</li></ol>",
        666,
        '<img src = "Megaslop.png" alt = "Megaslop" width="320px" height="200px"></img>'
    ),
    new Products( //16
        "Real e-state",
        "A digital copy of an authentic U.S. state<br><br><small>Drop Rates:<br>CA: 0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>NY:0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>TX: 0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>Wait, that's a thing?: 99.997% [common asf]</small>",
        1400000,
        '<img src = "Real e-state.png" alt = "Real e-state" width="320px" height="200px"></img>'
    ),
    new Products( //17
        "100plus (24 cans)",
        "Likely eligible for 10c refund scheme",
        19,
        '<img src = "100plus.png" alt = "100plus (24 cans)" width="320px" height="200px"></img>'
    ),
    new Products( //18
        "Oldpaper",
        "It's anything BUT new",
        22,
        '<img src = "oldpaper.png" alt = "Oldpaper" width="320px" height="200px"></img>'
    ),
    new Products( //19
        "Google Subtracts",
        "NO MORE ADDS LESS GO",
        22,
        '<img src = "Google Subtracts.png" alt = "Google Subtracts" width="320px" height="200px"></img>'
    ),
    new Products( //20
        "Computer Monitor",
        "By purchasing this item you agree to international cross-border data transfer and storage. You also waive the seller from regulations like PDPA and GDPR. If you disagree then why were you thinking of buying it in the first place?",
        10,
        '<img src = "Computer Monitor.png" alt = "Computer Monitor" width="320px" height="200px"></img>'
    ),
    new Products( //21
        "Red Flag",
        "Bro, it's literally a red flag. I warned you so DON'T BLAME ME",
        1,
        '<img src = "Red flag.png" alt = "Red Flag" width="320px" height="200px"></img>'
    ),
    new Products( //22
        "White Flag",
        "A perfect gift for your Parisian friends in 1940",
        1,
        '<img src = "White flag.png" alt = "White Flag" width="320px" height="200px"></img>'
    ),
    new Products( //23
        "Hoover Flag",
        "A perfect gift for your American friends in 1930",
        1,
        '<img src = "Hoover flag.png" alt = "Hoover Flag" width="320px" height="200px"></img>'
    ),
    new Products( //24
        "Time Machine to 1989 CE",
        "Good luck surviving Millennium Age, no internet for you (Wi-Fi password will not save you)<br><br>Also, enjoy the 50cm cube computers and 100kg radioactive TVs",
        1989,
        '<img src = "Time Machine.png" alt = "Time Machine to 1989 CE" width="320px" height="200px"></img>'
    ),
    new Products( //25
        "Social Contract",
        "I mean, sure, if you want a printed copy of it...",
        300,
        '<img src = "Social contract.png" alt = "Social Contract" width="320px" height="200px"></img>'
    ),
    new Products( //26
        "Digital Citizenship",
        "Obtain citizenship in the digital world to access the Internet<br><br><small>Limit 1 per person. Meatpuppets and Sockpuppets will result in your digital citizenship being revoked.</small>",
        0,
        '<img src = "Digital Citizenship.png" alt = "Digital Citizenship" width="320px" height="200px"></img>'
    ),
    new Products( //27
        "Blessing",
        "Please use it wisely, I sacrificed 1000 Karma points for it",
        88888888,
        '<img src = "Blessing.png" alt = "Blessing" width="320px" height="200px"></img>'
    ),
    new Products( //28
        "Partner (Business Relations)",
        "OK. So here's the plan. If our partnership generates $10, you get $4 and I get $4. The other $2 is lost to \"taxes\" EVEN THOUGH TAX COLLECTORS DIDN'T DO ANYTHING IN THIS PARTNERSHIP",
        99,
        '<img src = "No Image.png" alt = "Partner (Business Relations)" width="320px" height="200px"></img>'
    ),
    new Products( //29
        "Partner (Foreign Relations)",
        "Prerequisite Required!<br><br>Position 1 in the [Executive Power Ranking] leaderboard in your country",
        10000000,
        '<img src = "No Image.png" alt = "Partner (Foreign Relations)" width="320px" height="200px"></img>'
    ),
    new Products( //30
        "Partner (Intimate Relations)",
        "I swear, someone is hoarding a lot of them in the open market to create artificial scarcity",
        521,
        '<img src = "No Image.png" alt = "Partner (Intimate Relations)" width="320px" height="200px"></img>'
    ),
    new Products( //31
        "Sonion Rings",
        "Included in product: <ul><li>Onion Rings</li><li>Face paint (yellow and blue)</li><li>Paint brush</li><li>Artificial teardrops</li><li>Makeup artist (YouTube grade, 10 min)</li></ul>",
        140,
        '<img src = "No Image.png" alt = "Sonion Rings" width="320px" height="200px"></img>'
    ),
    new Products( //32
        "Brotato Chips",
        "It's just normal chips, what else do you want",
        3,
        '<img src = "No Image.png" alt = "Brotato Chips" width="320px" height="200px"></img>'
    ),
    new Products( //33
        "Berlin Wall",
        "Just a thought, it feels like celebrating a failure. A wall is supposed to stand up, not get crumbled into pieces",
        1600,
        '<img src = "No Image.png" alt = "Berlin Wall" width="320px" height="200px"></img>'
    ),
    new Products( //34
        "Great Wall",
        "It defends against the northern invaders",
        30000,
        '<img src = "No Image.png" alt = "Great Wall" width="320px" height="200px"></img>'
    ),
    new Products( //35
        "Great Green Wall",
        "It defends against de-forestation and desertification",
        2000000000,
        '<img src = "No Image.png" alt = "Great Green Wall" width="320px" height="200px"></img>'
    ),
    new Products( //36
        "Great Fire Wall",
        "It defends against dangerous things from the west",
        1,
        '<img src = "No Image.png" alt = "Great Fire Wall" width="320px" height="200px"></img>'
    ),
    new Products( //37
        "Wall Mart",
        "Our biggest customers include people in the government",
        100,
        '<img src = "No Image.png" alt = "Wall Mart" width="320px" height="200px"></img>'
    ),
    new Products( //38
        "Ultraslop",
        "You need something more potent than Megaslop? Well...<br><br>The moment the user types \"exe\", it will autocomplete the /execute command, meaning we will dispatch hitmen to /execute them. We will use the computer's cookies to collect information about the user and IP address to track their location.<br><br>We can't really offer anything better because what else can we give you?",
        25000,
        '<img src = "No Image.png" alt = "Ultraslop" width="320px" height="200px"></img>'
    ),
    new Products( //39
        "Lock In Coffee",
        "Got to grind until you admit \"Midnights become my afternoons\", University, and then National University Hospital",
        10,
        '<img src = "LockIn.png" alt = "Lock In Coffee" width="320px" height="200px"></img>'
    ),
    new Products( //40
        "Me 学",
        "Erm, does soft ice cream synergise with study sessions?",
        1,
        '<img src = "Mexue.png" alt = "Me 学" width="320px" height="200px"></img>'
    ),
    new Products( //41
        "Gemini's Sibling",
        "I mean, Gemini means twin so there's probably another Gemini",
        7200000,
        '<img src = "Doppelganger.png" alt = "Gemini\'s Sibling" width="320px" height="200px"></img>'
    ),
    new Products( //42
        "<small>Someone else's API key (NOT myki)</small>",
        "TIME TO BURN 200 BILLION TOKENS",
        10000,
        '<img src = "API.png" alt = "Someone else\'s API key (NOT myki)" width="320px" height="200px"></img>'
    ),
    new Products( //43
        "ABCs",
        "You need at least C to do cybersecurity",
        3500,
        '<img src = ABCs.png" alt = "ABCs" width="320px" height="200px"></img>'
    ),
];

//Start of AI-enhanced code segment
const savedData = JSON.parse(localStorage.getItem("rawCart"));

function checkout() {
    saveCart();
    window.location.href = 'payment.html';
}

function restoreCart() {
    if (savedData !== null && Array.isArray(savedData)) {
        for (let i = 0; i < inventory.length; i++) {
            if (savedData[i]) {
                inventory[i].count = savedData[i].count;
            }
        }
    }
}

function saveCart() {
    const rawCart = [];
    
    for (let i = 0; i < inventory.length; i++) {
        rawCart.push({
            count: inventory[i].count
        });
    }
    localStorage.setItem("rawCart", JSON.stringify(rawCart));
}

restoreCart();
//End of AI-enhanced code segment



function renderProducts() {
    for(let i = 0; i < inventory.length; i++) { //Label naming format is name#, info#, price# (e.g. name1, info2, price3)
        document.getElementById("name" + i).innerHTML = inventory[i].getName();
        document.getElementById("info" + i).innerHTML = inventory[i].getInfo();
        let priceDisplay = '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + inventory[i].getPrice();
        document.getElementById("price" + i).innerHTML = priceDisplay;
    }
}

function buyProduct(index) {
    inventory[index].buy();
}

function removeProduct(index) {
    inventory[index].remove();
}

function renderReceipt() {
    let receipt = "";
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            if(receipt != "") {
                receipt += "<br>";
            }
            receipt += inventory[i].getCount() + "x " + inventory[i].getName() + " (" 
            receipt += '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + inventory[i].getPrice() + " each)";
        }
    }
    document.getElementById("receipt").innerHTML = receipt;
}

function totalBill() {
    let totalBill = 0;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            totalBill += inventory[i].getCount() * inventory[i].getPrice();
        }
    }
    document.getElementById("totalBill").innerHTML = totalBill;
}

function totalBillwithIcon() {
    let totalBillwithIcon = 0;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            totalBillwithIcon += inventory[i].getCount() * inventory[i].getPrice();
        }
    }
    totalBillwithIcon = '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + totalBillwithIcon.toString();
    document.getElementById("totalBillwithIcon").innerHTML = totalBillwithIcon;
}

function reset() {
    for(let i = 0; i < inventory.length; i++) {
        inventory[i].count = 0;
    }
    saveCart();
    window.location.href = 'payment.html';
    alert("Cart has been reset!");
}

function goBack() {
    saveCart();
    window.location.href = 'index.html';
}

function confirm() {
    let isEmpty = 1;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            isEmpty = 0;
            break;
        }
    }
    if(isEmpty == 0) {
        saveCart();
        window.location.href = 'stripe.html';
    } else {
        alert("Your cart is empty.");
    }
}
