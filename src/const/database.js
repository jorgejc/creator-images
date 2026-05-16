const addUnknownOption = (options) => [
    ...options,
    {
        key: options.length + 1,
        value: 'Unknown / Not sure'
    }
]

const genre = addUnknownOption([
    { key: 1, value: 'Male' },
    { key: 2, value: 'Female' },
    { key: 3, value: 'Non-binary' }
])

const race = addUnknownOption([
    { key: 1, value: 'East Asian appearance' },
    { key: 2, value: 'South Asian appearance' },
    { key: 3, value: 'African descent appearance' },
    { key: 4, value: 'Latino/Hispanic appearance' },
    { key: 5, value: 'Middle Eastern appearance' },
    { key: 6, value: 'European descent appearance' }
])

const skin = addUnknownOption([
    { key: 1, value: 'Very fair' },
    { key: 2, value: 'Fair' },
    { key: 3, value: 'Light brown' },
    { key: 4, value: 'Medium brown' },
    { key: 5, value: 'Dark brown' },
    { key: 6, value: 'Very dark' }
])

const faceShape = addUnknownOption([
    { key: 1, value: 'Oval' },
    { key: 2, value: 'Round' },
    { key: 3, value: 'Square' },
    { key: 4, value: 'Rectangle' },
    { key: 5, value: 'Diamond' },
    { key: 6, value: 'Heart' },
    { key: 7, value: 'Triangle' }
])

const noseShape = addUnknownOption([
    { key: 1, value: 'Straight' },
    { key: 2, value: 'Aquiline' },
    { key: 3, value: 'Wide' },
    { key: 4, value: 'Narrow' },
    { key: 5, value: 'Upturned' },
    { key: 6, value: 'Downturned' }
])

const eyesColor = addUnknownOption([
    { key: 1, value: 'Dark brown' },
    { key: 2, value: 'Brown' },
    { key: 3, value: 'Hazel' },
    { key: 4, value: 'Green' },
    { key: 5, value: 'Blue' },
    { key: 6, value: 'Gray' },
    { key: 7, value: 'Black' }
])

const eyesShape = addUnknownOption([
    { key: 1, value: 'Almond' },
    { key: 2, value: 'Round' },
    { key: 3, value: 'Hooded' },
    { key: 4, value: 'Deep-set' },
    { key: 5, value: 'Monolid' },
    { key: 6, value: 'Upturned' },
    { key: 7, value: 'Downturned' }
])

const eyesSize = addUnknownOption([
    { key: 1, value: 'Small' },
    { key: 2, value: 'Medium' },
    { key: 3, value: 'Large' }
])

const hairColor = addUnknownOption([
    { key: 1, value: 'Black' },
    { key: 2, value: 'Dark brown' },
    { key: 3, value: 'Brown' },
    { key: 4, value: 'Light brown' },
    { key: 5, value: 'Blonde' },
    { key: 6, value: 'Red' },
    { key: 7, value: 'Gray' },
    { key: 8, value: 'White' }
])

const hairShape = addUnknownOption([
    { key: 1, value: 'Straight' },
    { key: 2, value: 'Wavy' },
    { key: 3, value: 'Curly' },
    { key: 4, value: 'Coily' }
])

const hairLength = addUnknownOption([
    { key: 1, value: 'Bald' },
    { key: 2, value: 'Very short' },
    { key: 3, value: 'Short' },
    { key: 4, value: 'Medium' },
    { key: 5, value: 'Long' }
])

const eyebrowsShape = addUnknownOption([
    { key: 1, value: 'Straight' },
    { key: 2, value: 'Soft arch' },
    { key: 3, value: 'High arch' },
    { key: 4, value: 'Curved' },
    { key: 5, value: 'Angular' }
])

const lipThickness = addUnknownOption([
    { key: 1, value: 'Thin' },
    { key: 2, value: 'Medium' },
    { key: 3, value: 'Full' }
])

const YES_NO = [
    { key: 1, value: 'Yes' },
    { key: 2, value: 'No' },
    { key: 3, value: 'Unknown / Not sure' }
]

const facialHair = addUnknownOption([
    { key: 1, value: 'None (clean-shaven)' },
    { key: 2, value: 'Mustache' },
    { key: 3, value: 'Short beard' },
    { key: 4, value: 'Full beard' },
    { key: 5, value: 'Goatee' }
])

const distinctiveMarks = addUnknownOption([
    { key: 1, value: 'No visible marks' },
    { key: 2, value: 'Scar on face' },
    { key: 3, value: 'Mole' },
    { key: 4, value: 'Freckles' },
    { key: 5, value: 'Tattoo visible on face/neck' }
])

const accessories = addUnknownOption([
    { key: 1, value: 'None' },
    { key: 2, value: 'Eyeglasses' },
    { key: 3, value: 'Sunglasses' },
    { key: 4, value: 'Earrings' },
    { key: 5, value: 'Cap / hat' }
])

export {
    YES_NO,
    accessories,
    distinctiveMarks,
    eyebrowsShape,
    faceShape,
    facialHair,
    genre,
    hairColor,
    hairLength,
    hairShape,
    eyesColor,
    eyesShape,
    eyesSize,
    lipThickness,
    noseShape,
    race,
    skin
}
