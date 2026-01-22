class Animal {
    constructor(name, age, weight, iq, height, mood, eyeColor, color) {
        this.name = name;
        this.age = age;
        this.weight = weight;
        this.iq = iq;
        this.height = height;
        this.mood = mood;
        this.eyeColor = eyeColor;
        this.color = color;
    }

    changeMood(newMood) {
        this.mood = newMood;
    }

    growOlder() {
        this.age += 1;
    }

    eat(amount) {
        this.weight += amount;
    }

    speak() {
        console.log(`${this.name} makes a sound`);
    }
}

class Raccoon extends Animal {
    speak() {
        console.log(`${this.name}: Let's do nothing!`);
    }
}

class BlueJay extends Animal {
    speak() {
        console.log(`${this.name}: Dude...`);
    }
}

class RedRobin extends Animal {
    speak() {
        console.log(`${this.name}: Hi there!`);
    }
}

const rigby = new Raccoon("Rigby", 23, 11, 85, 90, "lazy", "black", "brown");
const mordecai = new BlueJay(
    "Mordecai",
    23,
    12,
    110,
    100,
    "calm",
    "black",
    "blue"
);
const margaret = new RedRobin(
    "Margaret",
    22,
    10,
    115,
    95,
    "kind",
    "black",
    "red"
);

rigby.speak();
mordecai.speak();
margaret.speak();

rigby.changeMood("angry");
console.log(rigby.mood);

mordecai.eat(2);
console.log(mordecai.weight);

margaret.growOlder();
console.log(margaret.age);
