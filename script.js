
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor',
                        hasChildren: false,
                        items: []
                    },
                    {
                        name: 'Handmade',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Glass',
                        hasChildren: false,
                        items: []
                    }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor',
                        hasChildren: false,
                        items: []
                    }
                ]
            }
        ]
    };

    const items = new ListItems(
        document.getElementById('list-items'),
        data
    );

    items.render();
    items.init();

    function ListItems(el, data) {
        this.el = el;
        this.data = data;

        this.init = function () {
            this.el.addEventListener('click', (event) => {
                const arrow = event.target.closest('[data-open]');

                if (!arrow) {
                    return;
                }

                const parent = arrow.closest('[data-parent]');

                if (parent) {
                    this.toggleItems(parent);
                }
            });
        };

        this.render = function () {
            this.el.innerHTML = this.renderParent(this.data, true);
        };

        this.renderParent = function (data, isRoot = false) {
            const children = data.items.map(item => {
                if (item.hasChildren) {
                    return this.renderParent(item);
                }

                return this.renderChildren(item);
            }).join('');

            return `
                <div class="list-item ${isRoot ? 'list-item_open' : ''}" data-parent>
                    <div class="list-item__inner">
                        <img
                            class="list-item__arrow"
                            src="img/chevron-down.png"
                            alt="Открыть раздел"
                            data-open
                        >
                        <img
                            class="list-item__folder"
                            src="img/folder.png"
                            alt="Папка"
                        >
                        <span>${data.name}</span>
                    </div>
                    <div class="list-item__items">
                        ${children}
                    </div>
                </div>
            `;
        };

        this.renderChildren = function (data) {
            return `
                <div class="list-item">
                    <div class="list-item__inner">
                        <img
                            class="list-item__folder"
                            src="img/folder.png"
                            alt="Папка"
                        >
                        <span>${data.name}</span>
                    </div>
                </div>
            `;
        };

        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open');
        };
    }
}
