// All global variables
const explosivesSulfur = {
    rocket: 1400,
    c4: 2200,
    sochel: 480,
    bobovka: 120,
    ammoExplosives: 50,
    propan: 900,
}

const builds = {
    wals: {
        mvk: {
            name: 'mvkWals',
            ammoExplosives: 799,
            propan: 25,
            bobovka: 223,
            sochel: 36,
            c4: 8,
            rocket: 15,
        },
        metall: {
            name: 'metallWals',
            ammoExplosives: 461,
            propan: 13,
            bobovka: 112,
            sochel: 23,
            c4: 4,
            rocket: 8,
        },
        stone: {
            name: 'stoneWals',
            ammoExplosives: 185,
            propan: 7,
            bobovka: 46,
            sochel: 10,
            c4: 2,
            rocket: 4,
        },
        wood: {
            name: 'woodWals',
            ammoExplosives: 49,
            propan: 2,
            bobovka: 13,
            sochel: 3,
            c4: 1,
            rocket: 2,
        },
    },

    door: {
        wood: {
            name: 'woodDoor',
            ammoExplosives: 19,
            propan: 1,
            bobovka: 6,
            sochel: 2,
            c4: 1,
            rocket: 1,
        },
        metall: {
            name: 'metallDoor',
            ammoExplosives: 63,
            propan: 2,
            bobovka: 18,
            sochel: 4,
            c4: 1,
            rocket: 2,
        },
        garage: {
            name: 'garageDoor',
            ammoExplosives: 150,
            propan: 5,
            bobovka: 42,
            sochel: 9,
            c4: 2,
            rocket: 3,
        },
        mvk: {
            name: 'mvkDoor',
            ammoExplosives: 250,
            propan: 8,
            bobovka: 69,
            sochel: 15,
            c4: 3,
            rocket: 5,
        },
    },

    extra: {
        ironLoophole: {
            name: 'ironLoophole',
            ammoExplosives: 173,
            propan: 7,
            bobovka: 59,
            sochel: 13,
            c4: 2,
            rocket: 4,
        },
        windowMetall: {
            name: 'windowMetall',
            ammoExplosives: 140,
            propan: 5,
            bobovka: 39,
            sochel: 9,
            c4: 2,
            rocket: 3,
        },
        windowMvk: {
            name: 'windowMvk',
            ammoExplosives: 250,
            propan: 8,
            bobovka: 69,
            sochel: 15,
            c4: 3,
            rocket: 5,
        },
        windowWood: {
            name: 'windowWood',
            ammoExplosives: 49,
            propan: 2,
            bobovka: 13,
            sochel: 3,
            c4: 1,
            rocket: 2,
        },
        vitrina: {
            name: 'vitrina',
            ammoExplosives: 300,
            propan: 10,
            bobovka: 99,
            sochel: 18,
            c4: 3,
            rocket: 6,
        },
        doorPrizon: {
            name: 'doorPrizon',
            ammoExplosives: 75,
            propan: 3,
            bobovka: 21,
            sochel: 5,
            c4: 1,
            rocket: 2,
        },
        bigWalls: {
            wood: {
                name: 'woodbigWalls',
                ammoExplosives: 98,
                propan: 4,
                bobovka: 26,
                sochel: 6,
                c4: 2,
                rocket: 3,
            },
            stone: {
                name: 'stonebigWalls',
                ammoExplosives: 185,
                propan: 7,
                bobovka: 46,
                sochel: 10,
                c4: 2,
                rocket: 4,
            },
        },
    },
}

// --------------------------------------------------------



const addToArg = (mass, el) => { 
    mass.push(el)
}



let argConstruction = []
let explosive = 'rocket'
function calculate(argConstruction = [], explosive, explosivesSulfur, builds) {
    let gunpowder = 0
    let coal = 0

    const raidCounter = argConstruction.reduce((acc, el) => {
        switch(el) {
            case 'mvkWals':
                return acc += builds.wals.mvk[explosive]
            case 'metallWals':
                return acc += builds.wals.metall[explosive]
            case 'stoneWals':
                return acc += builds.wals.stone[explosive]
            case 'woodWals':
                return acc += builds.wals.wood[explosive]


            case 'woodDoor':
                return acc += builds.door.wood[explosive]
            case 'metallDoor':
                return acc += builds.door.metall[explosive]
            case 'garageDoor':
                return acc += builds.door.garage[explosive]
            case 'mvkDoor':
                return acc += builds.door.mvk[explosive]

            
            case 'ironLoophole':
                return acc += builds.extra.ironLoophole[explosive]
            case 'windowMetall':
                return acc += builds.extra.windowMetall[explosive]
            case 'windowMvk':
                return acc += builds.extra.windowMvk[explosive]
            case 'windowWood':
                return acc += builds.extra.windowWood[explosive]
            case 'vitrina':
                return acc += builds.extra.vitrina[explosive]
            case 'doorPrizon':
                return acc += builds.extra.doorPrizon[explosive]
            case 'woodbigWalls':
                return acc += builds.extra.bigWalls.wood[explosive]
            case 'stonebigWalls':
                return acc += builds.extra.bigWalls.stone[explosive]
        }
    }, 0)

    if (!raidCounter) {
        return {
            raidCounter: `${0}`, 
            raidSulfure: 0,
            gunpowder: 0,
            coal: 0,
        }
    }
    
    if (explosive === 'ammoExplosives') {
        gunpowder = Math.ceil(Math.floor(raidCounter / 2) * explosivesSulfur[explosive]) / 2
        coal = gunpowder * 3
        return {
            raidCounter: `${raidCounter}`, 
            raidSulfure: `~${Math.ceil(Math.floor(raidCounter / 2) * explosivesSulfur[explosive])}`,
            gunpowder: `~${gunpowder}`,
            coal: `~${coal}`,
        }
    }

    gunpowder = (raidCounter * explosivesSulfur[explosive]) / 2
    coal = gunpowder * 3
    return {
        raidCounter: `${raidCounter}`,
        raidSulfure: `~${raidCounter * explosivesSulfur[explosive]}`,
        gunpowder: `~${gunpowder}`,
        coal: `~${coal}`,
    }
}



const raidChoiced = document.querySelector('.calculate-raid__choiced')
const buttonsConstruction = document.querySelectorAll('.calculate-raid__construction-button button')
const clearButton = document.querySelector('.calculate-raid__choiced #clear')

buttonsConstruction.forEach(button => {
    button.addEventListener('click', () => {
        const img = button.querySelector('img')
        const id = button.id

        const newButton = document.createElement('button')
        const newImg = document.createElement('img')

        newImg.src = img.src
        newImg.alt = img.alt
        newImg.width = 100
        newImg.draggable = false
        newButton.appendChild(newImg)

        addToArg(argConstruction, id)
        changeResult()

        newButton.addEventListener('click', () => {
            newButton.remove()
            let index = argConstruction.findIndex(el => el == id)
            argConstruction.splice(index, 1)
            changeResult()
        })

        raidChoiced.appendChild(newButton)
    })
})

raidChoiced.addEventListener('click', (e) => {
    if (!argConstruction.length) {
        return
    }
    
    if (e.target.closest('#clear')) {
        argConstruction = []
        raidChoiced.innerHTML = `
            <button id="clear">
                <img draggable="false" src="./img/construction/hammer.png" alt="Button" width="100">
            </button>
        `

        const randomAudio = Math.floor(Math.random() * (2 - 0 + 1)) + 0
        const argAudio = [
            './sound/rem1.m4a',
            './sound/rem2.m4a',
            './sound/rem3.m4a',
        ]
        const playAudio = new Audio(argAudio[randomAudio])
        playAudio.volume = 0.11
        playAudio.play()
        
        changeResult()
    }
})



const raidCost = document.querySelector('.calculate-raid__result-raid-cost h1')
const sulfurCost = document.querySelector('.calculate-raid__result-sulfur-cost h1')
const coalCost = document.querySelector('.calculate-raid__result-coal-cost h1')
const gunpowderCost = document.querySelector('.calculate-raid__result-gunpowder-cost h1')

function changeResult() {
    let calc = (calculate(argConstruction, explosive, explosivesSulfur, builds))
    raidCost.innerText = calc.raidCounter
    sulfurCost.innerText = calc.raidSulfure
    coalCost.innerText = calc.coal
    gunpowderCost.innerText = calc.gunpowder
}



const buttonsRaid = document.querySelectorAll('.calculate-raid__raid-button button')

buttonsRaid.forEach(button => {
    const raidCostImg = document.querySelector('.calculate-raid__result-raid-cost img')
    
    button.addEventListener('click', () => {
        let id = button.id
        explosive = id

        buttonsRaid.forEach(el => {
            el.classList.remove('active')
        })

        switch(id) {
            case 'rocket':
                raidCostImg.src = './img/raid/rocket.png'
                button.classList.add('active')
                break
            case 'c4':
                raidCostImg.src = './img/raid/c4.png'
                button.classList.add('active')
                break
            case 'ammoExplosives':
                raidCostImg.src = './img/raid/expAmmp.png'
                button.classList.add('active')
                break
            case 'propan':
                raidCostImg.src = './img/raid/propan.webp'
                button.classList.add('active')
                break
            case 'sochel':
                raidCostImg.src = './img/raid/sachel.webp'
                button.classList.add('active')
                break
            case 'bobovka':
                raidCostImg.src = './img/raid/bobovka.webp'
                button.classList.add('active')
                break
        }

        changeResult()
    })
})