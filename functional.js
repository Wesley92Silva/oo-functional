const faker = require('faker')

const Human = (name, age) => {
    return {
        name,
        age,

        greet() {
            return Math.random() > 0.5 ? 'Hi' : 'Hello'
        }
    }
}

const randomHuman = Human(faker.name.firstName(), faker.datatype.number(99))

console.log(`${randomHuman.greet()}, I'm ${randomHuman.name}`)

const randomWizard = Human(faker.name.firstName(), faker.datatype.number(150))

randomWizard.powers = [
    'Oculus Reparo',
    'Alohomora',
    'Wingardium Leviosa'
]

const showRandomPower = (powers = []) => {
    if (powers.length <= 0) {
        return "I haven't developes any power yet, but I'm learning at Hogwartz!"
    } else {
        const randomIndex = Math.floor(Math.random() * powers.length)
        return powers[randomIndex]
    }
}

randomWizard.showRandomPower = showRandomPower

console.log(`${randomWizard.greet()}, I'm ${randomWizard.name}. I'm a Wizard`)
console.log(`Here's onde of my powers ${randomWizard.showRandomPower(randomWizard.powers)}`)

const anotherRandomWizard = Human(faker.name.firstName(), faker.datatype.number(150))

anotherRandomWizard.showRandomPower = showRandomPower

console.log(`${anotherRandomWizard.greet()}, I'm ${anotherRandomWizard.name}. I'm a Wizard`)
console.log(anotherRandomWizard.showRandomPower())

const randomGaucho = Human(faker.name.firstName(), faker.datatype.number(99))

randomGaucho.greet = () => 'E aí Thcê'

console.log(`${randomGaucho.greet()}, me chamo ${randomGaucho.name}`)

const randomMineiro = Human(faker.name.firstName(), faker.datatype.number(99))

randomMineiro.greet = () => 'Bão'

console.log(`${randomMineiro.greet()}, michamo ${randomMineiro.name}`)