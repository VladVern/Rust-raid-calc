const banditStoreButtons = document.querySelectorAll('.bandit-store button')

banditStoreButtons.forEach(button => {
    button.addEventListener('click', () => {
        const inputBandit = document.querySelectorAll('.bandit-store__result-input input')
        const textBandit = document.querySelectorAll('.bandit-store__result-text h1')

        switch(button.id) {
            case 'cornButton':
                textBandit[0].innerText = Math.round((inputBandit[0].value / 15) * 10)
                break

            case 'clothButton':
                textBandit[1].innerText = Math.round((inputBandit[1].value / 80) * 10)
                break

            case 'salmonButton':
                textBandit[2].innerText = Math.round((inputBandit[2].value / 1) * 5)
                break

            case 'fertilizerButton':
                textBandit[3].innerText = Math.round((inputBandit[3].value / 2) * 3)
                break
        }
    })
})