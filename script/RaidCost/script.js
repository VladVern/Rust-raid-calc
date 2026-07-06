const buttonsRaidCost = document.querySelectorAll('.raid-cost__choice-raid button')

buttonsRaidCost.forEach(button => {
    const sulfur = document.querySelector('.raid-cost__result-sulfur')
    const coal = document.querySelector('.raid-cost__result-coal')
    const gunpowder = document.querySelector('.raid-cost__result-gunpowder')

    button.addEventListener('click', () => {
        let id = button.id

        buttonsRaidCost.forEach(el => {
            el.classList.remove('active')
        })

        switch (id) {
            case 'rocket':
                sulfur.innerText = explosivesSulfur.rocket
                gunpowder.innerText = (explosivesSulfur.rocket) / 2
                coal.innerText = (explosivesSulfur.rocket / 2) * 3
                button.classList.add('active')
                break

            case 'c4':
                sulfur.innerText = explosivesSulfur.c4
                gunpowder.innerText = (explosivesSulfur.c4) / 2
                coal.innerText = (explosivesSulfur.c4 / 2) * 3
                button.classList.add('active')
                break

            case 'ammoExplosives':
                sulfur.innerText = explosivesSulfur.ammoExplosives
                gunpowder.innerText = (explosivesSulfur.ammoExplosives) / 2
                coal.innerText = (explosivesSulfur.ammoExplosives / 2) * 3
                button.classList.add('active')
                break

            case 'propan':
                sulfur.innerText = explosivesSulfur.propan
                gunpowder.innerText = (explosivesSulfur.propan) / 2
                coal.innerText = (explosivesSulfur.propan / 2) * 3
                button.classList.add('active')
                break

            case 'sochel':
                sulfur.innerText = explosivesSulfur.sochel
                gunpowder.innerText = (explosivesSulfur.sochel) / 2
                coal.innerText = (explosivesSulfur.sochel / 2) * 3
                button.classList.add('active')
                break

            case 'bobovka':
                sulfur.innerText = explosivesSulfur.bobovka
                gunpowder.innerText = (explosivesSulfur.bobovka) / 2
                coal.innerText = (explosivesSulfur.bobovka / 2) * 3
                button.classList.add('active')
                break
        }
    })
})