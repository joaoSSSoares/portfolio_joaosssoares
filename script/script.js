//Animação de abrir a caixinha do index
const links = document.querySelectorAll(".item_menu");

links.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const destino = this.href;

        this.classList.add("saindo");

        setTimeout(() => {
            window.location.href = destino;
        }, 500);

    });

});

