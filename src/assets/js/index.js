let module = (() => {

    function menuAccordion() {
        let btn = document.querySelectorAll('.sidebar__menu-section .sidebar__menu-section-title');
        let content;
        let contentInner;
        if (btn) {
            for (let index = 0; index < btn.length; index++) {
                btn[index].addEventListener('click', function (e) {
                    content = document.querySelector(`.sidebar__menu-list-wrap[data-wrap="${this.dataset.btn}"]`);
                    contentInner = document.querySelector(`.sidebar__menu-list[data-list="${this.dataset.btn}"]`);
                    let maxHeightContent = parseFloat(getComputedStyle(content).maxHeight);
                    if (maxHeightContent > 0 || isNaN(maxHeightContent)) {
                        content.style.maxHeight = 0;
                    } else {
                        content.style.maxHeight = contentInner.scrollHeight + "px";
                    }
                })
            }
        }
    }
    // menuAccordion();

    function showMenu(){
        let btn = document.querySelector('.header__btn-menu');
        let menu = document.querySelector('.header__menu');
        if(btn && menu){            
            btn.addEventListener('click', function(e){
                let maxHeightContent = parseFloat(getComputedStyle(menu).maxHeight);
                console.log(menu.scrollHeight, maxHeightContent);
                if (maxHeightContent > 0 || isNaN(maxHeightContent)) {
                    menu.style.maxHeight = 0;
                } else {
                    menu.style.maxHeight = menu.scrollHeight + "px";
                }
            })
        }
    }
    showMenu();

})();

export default module;