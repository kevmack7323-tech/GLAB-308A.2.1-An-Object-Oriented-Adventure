const adventurer = {
    name: "Robin",
    health: 10,
    inventory: ["sword", "potion", "artifact"],
    companion: {
        name: "Leo",
        type: "Cat",
        companion: {
            name: "Frank",
            type: "Flea",
            inventory: ["small hat", "sunglasses"]
        }
    },
    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}`);
        return result;
    }
};

for (let item of adventurer.inventory) {
}

class Character {
    static maxHealth = 100;

    constructor(name) {
        this.name = name;
        this.health = 100;
        this.inventory = [];
    }
    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}`);
        return result;
    }
}

const robin = new Character("Robin");

robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("Frank");
robin.companion.companion.type = "Flea";
robin.companion.companion.inventory = ["small hat", "sunglasses"];

class Adventurer extends Character {
    static roles = ["Fighter", "Healer", "Wizard"]
    constructor (name, role) {
    super(name);
    if(!Adventurer.roles.includes(role)){
        console.log(`Invalid role: ${role}`);
        
    }
    this.role = role;
    this.inventory.push("bedroll", "50 gold coins");
  }
  scout () {
    console.log(`${this.name} is scouting ahead...`);
    this.roll();
  }
}

class Companion extends Character{
    constructor(name, type){
        super(name);
        this.type = type;
    }
}

const robin2 = new Adventurer("Robin", "Fighter");

robin2.companion = new Companion("Leo", "Cat");
robin2.companion.companion = new Companion("Frank", "Flea");
robin2.companion.companion.inventory.push("small hat", "sunglasses")

class AdventurerFactory{
    constructor(role){
        this.role = role;
        this.adventurers = [];
    }
    generate(name){
        const newAdventurer = new Adventurer(name, this.role);
        this.adventurers.push(newAdventurer);
        return newAdventurer
    }
    findByIndex(index){
        return this.adventurers[index];
    }
    findByName(name){
        return this.adventurers.find(a => a.name === name);
    }
}

const healers = new AdventurerFactory("Healer");
healers.generate("Robin");
healers.generate("Sam");

Adventurer.prototype.duel = function(opponent){
    console.log(`\n${this.name} challenges ${opponent.name} to a duel!`);

    while(this.health > 50 && opponent.health > 50){
        const roll1 = this.roll();
        const roll2 = opponent.roll();

        if(roll1 > roll2){
            opponent.health -= 10;
            console.log(`${this.name} wins the round! ${opponent.name} loses 1 health.`)
        } else if(roll2 > roll1){
            this.health -= 10;
            console.log(`${opponent.name} wins the round! ${this.name} loses 1 health`)
        } else {
            console.log("It's a tie!");
        }
        console.log(`${this.name}: ${this.health} | ${opponent.name}: ${opponent.health}`)
        }
        const winner = this.health > opponent.health ? this.name : opponent.name;
        console.log(`\n${winner} wins the duel!`);
    };


robin2.scout(); 

const healer1 = healers.findByIndex(0); 
const healer2 = healers.findByName("Sam"); 

healer1.duel(healer2);
