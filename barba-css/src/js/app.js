import barba from "@barba/core";
import barbaCss from "@barba/css";

barba.use(barbaCss);

const body = document.querySelector("body");

barba.hooks.before(data => {
    const background = data.current.container.dataset.background;
    console.log(background);
    body.style.setProperty("--page-background", background);
});

barba.init({
    wrapper: "body",
    container: "header",
    transitions: [
        {
            name: "home",
            sync: true,
            to: {
                namespace: ["home"],
            },
            once() {},
            leave() {},
            enter() {},
        },
        {
            name: "fade",
            to: {
                namespace: ["fade"],
            },
            leave() {},
            enter() {},
        },
        {
            name: "clip",
            sync: true,
            to: {
                namespace: ["clip"],
            },
            leave() {},
            enter() {},
        },
        {
            name: "with-cover",
            to: {
                namespace: ["with-cover"],
            },
            leave() {},
            enter() {},
        },
    ],
});
