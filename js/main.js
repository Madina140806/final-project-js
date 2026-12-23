import { BurgerMenu } from "./components/BurgerMenu.js";
import { Location } from "./components/Location.js";
import { Card } from "./components/Card.js";
import { Filter } from "./components/Filter.js";
import { Basket } from "./components/Basket.js";
import { Accordion } from "./components/Accordion.js";
import { Slider } from "./components/Slider.js";
import { Validate } from "./components/Validation.js";

window.addEventListener('DOMContentLoaded', () => {
    BurgerMenu();
    Location();
    Card();
    Filter();
    Basket();
    Accordion();
    Slider();
    Validate();
});
