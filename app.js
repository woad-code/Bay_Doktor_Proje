document.addEventListener('DOMContentLoaded', () => {
    const messages = {
        retina: 'Retinaya dokundun! Ona iyi gelen şey: havuç',
        eye: 'Göze dokundun! Ona iyi gelen şey: göz damlası',
        nose: 'Buruna dokundun! Ona iyi gelen şey: burun spreyi',
        lip: 'Dudağa dokundun! Ona iyi gelen şey: bal',
        arm: 'Kola dokundun! Ona iyi gelen şey: dinlenme',
        leg: 'Bacağa dokundun! Ona iyi gelen şey: yürüyüş',
        body: 'Gövdeye dokundun! Ona iyi gelen şey: spor',
        head: 'Kafaya dokundun! Ona iyi gelen şey: şapka',
        skeleton: 'Kafaya dokundun! Ona iyi gelen şey: şapka'
    };

    // Event delegation ile tüm tıklamaları yakala
    document.querySelector('.skeleton').addEventListener('click', (e) => {
        let el = e.target;
        while (el && el !== e.currentTarget) {
            const className = el.classList[0];
            if (className && messages[className]) {
                alert(messages[className]);
                break;
            }
            el = el.parentElement;
        }
    });
});