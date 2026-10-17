import { users, getAdults } from "./users.js";
import { renderUsers } from "./ui.js";

const adults = getAdults(users);
renderUsers(adults, document.querySelector("#result"));
