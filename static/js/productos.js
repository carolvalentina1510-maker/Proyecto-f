// productos.js

const productos = {
    mangas: {
        "Naruto": [
            { id: "naruto-1", nombre: "Naruto Tomo 1", precio: 25000, imagen: "static/img/naruto.png" },
            { id: "naruto-2", nombre: "Naruto Tomo 2", precio: 25000, imagen: "static/img/naruto.png" },
            { id: "naruto-3", nombre: "Naruto Tomo 3", precio: 25000, imagen: "static/img/naruto.png" }
        ],
        "Kimetsu": [
            { id: "kimetsu-1", nombre: "Kimetsu Tomo 1", precio: 25000, imagen: "static/img/kimetsu.webp" },
            { id: "kimetsu-2", nombre: "Kimetsu Tomo 2", precio: 25000, imagen: "static/img/kimetsu.webp" },
            { id: "kimetsu-3", nombre: "Kimetsu Tomo 3", precio: 25000, imagen: "static/img/kimetsu.webp" }
        ],
        "Jujutsu": [
            { id: "jujutsu-1", nombre: "Jujutsu Tomo 1", precio: 26000, imagen: "static/img/jujutsu.webp" },
            { id: "jujutsu-2", nombre: "Jujutsu Tomo 2", precio: 26000, imagen: "static/img/jujutsu.webp" },
            { id: "jujutsu-3", nombre: "Jujutsu Tomo 3", precio: 26000, imagen: "static/img/jujutsu.webp" }
        ]
    },

    figuras: {
        "Naruto": [
            { id: "naruto-figura-1", nombre: "Figura Naruto 1", precio: 85000, imagen: "static/img/naruto_fig1.png" },
            { id: "naruto-figura-2", nombre: "Figura Naruto 2", precio: 90000, imagen: "static/img/naruto_fig2.png" },
            { id: "naruto-figura-3", nombre: "Figura Naruto 3", precio: 87000, imagen: "static/img/naruto_fig3.png" },
            { id: "naruto-figura-4", nombre: "Figura Naruto 4", precio: 95000, imagen: "static/img/naruto_fig4.png" }
        ],
        "Kimetsu": [
            { id: "kimetsu-figura-1", nombre: "Figura Kimetsu 1", precio: 90000, imagen: "static/img/kimetsu_fig1.png" },
            { id: "kimetsu-figura-2", nombre: "Figura Kimetsu 2", precio: 92000, imagen: "static/img/kimetsu_fig2.png" },
            { id: "kimetsu-figura-3", nombre: "Figura Kimetsu 3", precio: 88000, imagen: "static/img/kimetsu_fig3.png" },
            { id: "kimetsu-figura-4", nombre: "Figura Kimetsu 4", precio: 97000, imagen: "static/img/kimetsu_fig4.png" }
        ],
        "Jujutsu": [
            { id: "jujutsu-figura-1", nombre: "Figura Jujutsu 1", precio: 89000, imagen: "static/img/jujutsu_fig1.png" },
            { id: "jujutsu-figura-2", nombre: "Figura Jujutsu 2", precio: 91000, imagen: "static/img/jujutsu_fig2.png" },
            { id: "jujutsu-figura-3", nombre: "Figura Jujutsu 3", precio: 93000, imagen: "static/img/jujutsu_fig3.png" },
            { id: "jujutsu-figura-4", nombre: "Figura Jujutsu 4", precio: 95000, imagen: "static/img/jujutsu_fig4.png" }
        ]
    },

    posters: {
        "Naruto": [
            { id: "naruto-poster-1", nombre: "Poster Naruto 1", precio: 15000, imagen: "static/img/naruto_poster1.png" },
            { id: "naruto-poster-2", nombre: "Poster Naruto 2", precio: 15000, imagen: "static/img/naruto_poster2.png" },
            { id: "naruto-poster-3", nombre: "Poster Naruto 3", precio: 15000, imagen: "static/img/naruto_poster3.png" },
            { id: "naruto-poster-4", nombre: "Poster Naruto 4", precio: 15000, imagen: "static/img/naruto_poster4.png" }
        ],
        "Kimetsu": [
            { id: "kimetsu-poster-1", nombre: "Poster Kimetsu 1", precio: 15000, imagen: "static/img/kimetsu_poster1.png" },
            { id: "kimetsu-poster-2", nombre: "Poster Kimetsu 2", precio: 15000, imagen: "static/img/kimetsu_poster2.png" },
            { id: "kimetsu-poster-3", nombre: "Poster Kimetsu 3", precio: 15000, imagen: "static/img/kimetsu_poster3.png" },
            { id: "kimetsu-poster-4", nombre: "Poster Kimetsu 4", precio: 15000, imagen: "static/img/kimetsu_poster4.png" }
        ],
        "Jujutsu": [
            { id: "jujutsu-poster-1", nombre: "Poster Jujutsu 1", precio: 15000, imagen: "static/img/jujutsu_poster1.png" },
            { id: "jujutsu-poster-2", nombre: "Poster Jujutsu 2", precio: 15000, imagen: "static/img/jujutsu_poster2.png" },
            { id: "jujutsu-poster-3", nombre: "Poster Jujutsu 3", precio: 15000, imagen: "static/img/jujutsu_poster3.png" },
            { id: "jujutsu-poster-4", nombre: "Poster Jujutsu 4", precio: 15000, imagen: "static/img/jujutsu_poster4.png" }
        ]
    },

    accesorios: {
        "Naruto": [
            { id: "naruto-accesorio-1", nombre: "Accesorio Naruto 1", precio: 12000, imagen: "static/img/naruto_acc1.png" },
            { id: "naruto-accesorio-2", nombre: "Accesorio Naruto 2", precio: 12000, imagen: "static/img/naruto_acc2.png" },
            { id: "naruto-accesorio-3", nombre: "Accesorio Naruto 3", precio: 12000, imagen: "static/img/naruto_acc3.png" },
            { id: "naruto-accesorio-4", nombre: "Accesorio Naruto 4", precio: 12000, imagen: "static/img/naruto_acc4.png" }
        ],
        "Kimetsu": [
            { id: "kimetsu-accesorio-1", nombre: "Accesorio Kimetsu 1", precio: 12000, imagen: "static/img/kimetsu_acc1.png" },
            { id: "kimetsu-accesorio-2", nombre: "Accesorio Kimetsu 2", precio: 12000, imagen: "static/img/kimetsu_acc2.png" },
            { id: "kimetsu-accesorio-3", nombre: "Accesorio Kimetsu 3", precio: 12000, imagen: "static/img/kimetsu_acc3.png" },
            { id: "kimetsu-accesorio-4", nombre: "Accesorio Kimetsu 4", precio: 12000, imagen: "static/img/kimetsu_acc4.png" }
        ],
        "Jujutsu": [
            { id: "jujutsu-accesorio-1", nombre: "Accesorio Jujutsu 1", precio: 12000, imagen: "static/img/jujutsu_acc1.png" },
            { id: "jujutsu-accesorio-2", nombre: "Accesorio Jujutsu 2", precio: 12000, imagen: "static/img/jujutsu_acc2.png" },
            { id: "jujutsu-accesorio-3", nombre: "Accesorio Jujutsu 3", precio: 12000, imagen: "static/img/jujutsu_acc3.png" },
            { id: "jujutsu-accesorio-4", nombre: "Accesorio Jujutsu 4", precio: 12000, imagen: "static/img/jujutsu_acc4.png" }
        ]
    }
};