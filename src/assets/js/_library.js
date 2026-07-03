
export let levelingHeight = function (elem, innerElem, maxWidth = 20) {
    let item = document.querySelectorAll(elem);
    let itemInner = document.querySelectorAll(innerElem);
    function handler() {
        let height = 0;
        if (window.matchMedia(`(max-width: ${maxWidth}px)`).matches) {
            for (let i = 0; i < item.length; i++) {
                item[i].style['min-height'] = 'fit-content';
            }
        } else {
            for (let i = 0; i < itemInner.length; i++) {
                if (height < itemInner[i].offsetHeight) {
                    height = itemInner[i].offsetHeight;
                }
            }
            for (let i = 0; i < item.length; i++) {
                item[i].style['min-height'] = `${height}px`;
            }
        }
    }
    window.addEventListener('load', function () {
        if (item && itemInner) {
            handler();
            window.addEventListener('resize', handler);
        }
    })

    if (item && itemInner) {
        handler();
        window.addEventListener('resize', handler);
    }
}

// аккордеон
export let accordion = function (questions, answers, activClassQuestion, activClassAnswer) {
    let btn = document.querySelectorAll(questions);
    let elemsContent = document.querySelectorAll(answers);
    let content;
    for (let index = 0; index < btn.length; index++) {
        btn[index].addEventListener('click', function (e) {
            content = document.querySelector('.content-' + this.dataset.btn);
            let maxHeightContent = parseFloat(getComputedStyle(content).maxHeight);
            if (maxHeightContent > 0 || isNaN(maxHeightContent)) {
                content.style.maxHeight = 0;
                this.classList.remove(activClassQuestion);
                content.classList.remove(activClassAnswer);
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
                this.classList.add(activClassQuestion);
                content.classList.add(activClassAnswer);
            }
        })
    }
}


export let tooltip = function (selector) {
    let items = document.querySelectorAll(selector);
    let tooltipElem;
    let coords;
    let left;
    let top;

    let of = true;

    let touchDevice = 'ontouchstart' in document.documentElement;
    if (!touchDevice) {
        for (let i = 0; i < items.length; i++) {
            items[i].addEventListener('mouseenter', function (e) {

                if (this.dataset.tooltip && of) {
                    of = false;
                    tooltipElem = document.createElement('div');
                    tooltipElem.className = 'tooltip';
                    tooltipElem.innerHTML = this.dataset.tooltip;
                    document.body.append(tooltipElem);
                    coords = this.getBoundingClientRect();
                    tooltipElem.style.maxWidth = (this.offsetWidth - 15) + 'px';
                    left = coords.left + (this.offsetWidth - tooltipElem.offsetWidth) / 2;
                    if (left < 0) left = 0;

                    top = coords.top + 65;

                    if (document.documentElement.clientHeight - top < tooltipElem.offsetHeight + 65) {
                        top = coords.bottom - tooltipElem.offsetHeight - 65;
                    }
                    tooltipElem.style.left = left + 'px';
                    tooltipElem.style.top = top + 'px';

                    tooltipElem.classList.add('tooltip--activ');
                }
            })

            items[i].addEventListener('mouseleave', function (e) {
                if (tooltipElem) {
                    tooltipElem.remove();
                    tooltipElem = null;

                    of = true;
                }
            });
        }

        window.addEventListener('scroll', function () {
            if (tooltipElem) {
                tooltipElem.remove();
                tooltipElem = null;
                of = true;
            }
        })
    }
}