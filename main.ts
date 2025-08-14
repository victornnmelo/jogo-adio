input.onButtonPressed(Button.A, function () {
    Num1 = randint(0, 10)
    basic.showNumber(Num1)
    basic.pause(2000)
    basic.clearScreen()
    basic.pause(100)
    basic.showLeds(`
        . . . . .
        . . # . .
        . # # # .
        . . # . .
        . . . . .
        `)
    basic.pause(2000)
    basic.clearScreen()
    basic.pause(100)
    Num2 = randint(0, 10)
    basic.showNumber(Num2)
    basic.pause(2000)
    basic.clearScreen()
    basic.pause(100)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(Num1 + Num2)
})
let Num1 = 0
let Num2 = 0
Num2 = randint(0, 10)
Num1 = randint(0, 10)
